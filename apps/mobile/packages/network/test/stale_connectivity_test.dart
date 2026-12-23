import 'package:dio/dio.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:network/network.dart';

/// Stands in for the server: answers, or fails like a dead connection.
class _FakeServer extends Interceptor {
  bool reachable = true;
  int calls = 0;

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    calls++;
    if (reachable) {
      handler.resolve(
        Response<dynamic>(
          requestOptions: options,
          statusCode: 200,
          data: <String, dynamic>{'ok': true},
        ),
      );
    } else {
      handler.reject(
        DioException(
          requestOptions: options,
          type: DioExceptionType.connectionError,
        ),
        true,
      );
    }
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  late MockStreamHandlerEventSink connectivity;
  final server = _FakeServer();

  setUpAll(() async {
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockStreamHandler(
      const EventChannel('dev.fluttercommunity.plus/connectivity_status'),
      MockStreamHandler.inline(
        onListen: (_, sink) => connectivity = sink,
      ),
    );
    NetworkInitializer.initialize(
      interceptors: <Interceptor>[server, ErrorInterceptor()],
    );
    await pumpEventQueue();
  });

  setUp(() {
    server
      ..reachable = true
      ..calls = 0;
  });

  Future<List<dynamic>> requestAll() {
    final client = NetworkInitializer.getApiClient;
    return Future.wait(<Future<dynamic>>[
      client.get(path: 'https://example.test/a'),
      client.post(path: 'https://example.test/a', data: const {}),
      client.put(path: 'https://example.test/a', data: const {}),
      client.patch(path: 'https://example.test/a', data: const {}),
      client.delete(path: 'https://example.test/a'),
    ]);
  }

  for (final status in <String>['none', 'other', 'vpn']) {
    test('a last reported "$status" does not block a server that answers',
        () async {
      // iOS drops the "back online" event while the app is in the background,
      // so this can stay the last thing the app ever heard.
      connectivity.success(<String>[status]);
      await pumpEventQueue();

      expect(
        await requestAll(),
        everyElement(<String, dynamic>{'ok': true}),
      );
      expect(server.calls, 5);
    });
  }

  test('a server that cannot be reached is still reported as offline',
      () async {
    server.reachable = false;
    connectivity.success(<String>['none']);
    await pumpEventQueue();

    for (final result in await requestAll()) {
      expect(
        (result as ErrorResponse).data,
        ApiResponseErrorType.noInternet,
      );
    }
  });
}
