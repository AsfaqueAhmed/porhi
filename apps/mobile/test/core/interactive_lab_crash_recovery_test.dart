import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:porhi/core/widgets/interactive_lab/interactive_lab_card.dart';
import 'package:webview_flutter/webview_flutter.dart';
// Ships with webview_flutter; needed only to fake the native web view.
// ignore: depend_on_referenced_packages
import 'package:webview_flutter_platform_interface/webview_flutter_platform_interface.dart'
    show
        PlatformNavigationDelegate,
        PlatformNavigationDelegateCreationParams,
        PlatformWebViewController,
        PlatformWebViewControllerCreationParams,
        PlatformWebViewWidget,
        PlatformWebViewWidgetCreationParams,
        LoadRequestParams,
        WebViewPlatform;

class _FakeController extends PlatformWebViewController {
  _FakeController(super.params) : super.implementation();

  final List<String> loads = [];
  int reloads = 0;

  @override
  Future<void> setJavaScriptMode(JavaScriptMode mode) async {}

  @override
  Future<void> setBackgroundColor(Color color) async {}

  @override
  Future<void> setPlatformNavigationDelegate(
    PlatformNavigationDelegate handler,
  ) async {}

  @override
  Future<void> loadRequest(LoadRequestParams params) async {
    loads.add(params.uri.toString());
  }

  @override
  Future<void> reload() async => reloads++;
}

class _FakeNavigationDelegate extends PlatformNavigationDelegate {
  _FakeNavigationDelegate(super.params) : super.implementation();

  void Function(WebResourceError)? onError;
  void Function(String)? onFinished;

  @override
  Future<void> setOnNavigationRequest(
    NavigationRequestCallback onNavigationRequest,
  ) async {}

  @override
  Future<void> setOnPageStarted(void Function(String) onPageStarted) async {}

  @override
  Future<void> setOnPageFinished(
    void Function(String) onPageFinished,
  ) async {
    onFinished = onPageFinished;
  }

  @override
  Future<void> setOnWebResourceError(
    void Function(WebResourceError) onWebResourceError,
  ) async {
    onError = onWebResourceError;
  }
}

class _FakeWebViewWidget extends PlatformWebViewWidget {
  _FakeWebViewWidget(super.params) : super.implementation();

  @override
  Widget build(BuildContext context) =>
      const SizedBox.expand(key: ValueKey('fake-web-view'));
}

class _FakeWebViewPlatform extends WebViewPlatform {
  late _FakeController controller;
  late _FakeNavigationDelegate delegate;

  @override
  PlatformWebViewController createPlatformWebViewController(
    PlatformWebViewControllerCreationParams params,
  ) => controller = _FakeController(params);

  @override
  PlatformNavigationDelegate createPlatformNavigationDelegate(
    PlatformNavigationDelegateCreationParams params,
  ) => delegate = _FakeNavigationDelegate(params);

  @override
  PlatformWebViewWidget createPlatformWebViewWidget(
    PlatformWebViewWidgetCreationParams params,
  ) => _FakeWebViewWidget(params);
}

void main() {
  const labUrl = 'https://example.test/uploads/interactive/a-lab.html#tab=x';
  const otherUrl = 'https://example.test/uploads/interactive/b-lab.html';
  final retry = find.text('আবার চেষ্টা করো');
  final webView = find.byKey(const ValueKey('fake-web-view'));
  late _FakeWebViewPlatform platform;
  WebViewPlatform? previous;

  setUp(() {
    previous = WebViewPlatform.instance;
    WebViewPlatform.instance = platform = _FakeWebViewPlatform();
  });
  tearDown(() {
    if (previous != null) WebViewPlatform.instance = previous;
  });

  Future<void> open(WidgetTester tester, {String url = labUrl}) =>
      tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: InteractiveLabWebView(widgetUrl: url, fullScreen: true),
          ),
        ),
      );

  Future<void> fail(WidgetTester tester, WebResourceErrorType type) async {
    platform.delegate.onError!(
      WebResourceError(errorCode: 2, description: '', errorType: type),
    );
    await tester.pump();
  }

  Future<void> crash(WidgetTester tester) =>
      fail(tester, WebResourceErrorType.webContentProcessTerminated);

  testWidgets('first crash reloads the same lab without a message', (
    tester,
  ) async {
    await open(tester);
    expect(platform.controller.loads, [labUrl]);
    await crash(tester);
    expect(platform.controller.loads, [labUrl, labUrl]);
    expect(webView, findsOneWidget);
    expect(retry, findsNothing);
  });

  testWidgets('second crash stops reloading and offers a retry', (
    tester,
  ) async {
    await open(tester);
    await crash(tester);
    await crash(tester);
    expect(platform.controller.loads, hasLength(2));
    expect(retry, findsOneWidget);
    expect(webView, findsNothing);
    expect(find.byType(LinearProgressIndicator), findsNothing);
  });

  testWidgets('retry reloads and allows one more automatic reload', (
    tester,
  ) async {
    await open(tester);
    await crash(tester);
    await crash(tester);
    await tester.tap(retry);
    await tester.pump();
    expect(platform.controller.loads, hasLength(3));
    expect(webView, findsOneWidget);
    expect(retry, findsNothing);
    await crash(tester);
    expect(platform.controller.loads, hasLength(4));
    expect(retry, findsNothing);
  });

  testWidgets('opening another lab clears the message', (tester) async {
    await open(tester);
    await crash(tester);
    await crash(tester);
    await open(tester, url: otherUrl);
    await tester.pump();
    expect(platform.controller.loads.last, otherUrl);
    expect(retry, findsNothing);
    expect(webView, findsOneWidget);
  });

  // Loading the same address with a #tab only switches tabs inside the page.
  testWidgets('the reload button really reloads an open lab', (tester) async {
    await open(tester);
    platform.delegate.onFinished!(labUrl);
    await tester.pump();
    await tester.tap(find.byIcon(Icons.refresh_rounded));
    await tester.pump();
    expect(platform.controller.loads, [labUrl, labUrl]);
    expect(platform.controller.reloads, 1);
  });

  testWidgets('a crashed or different page is loaded once, not reloaded', (
    tester,
  ) async {
    await open(tester);
    platform.delegate.onFinished!(labUrl);
    await crash(tester);
    await open(tester, url: otherUrl);
    await tester.pump();
    expect(platform.controller.loads, [labUrl, labUrl, otherUrl]);
    expect(platform.controller.reloads, 0);
  });

  testWidgets('ordinary load errors do not trigger a reload', (tester) async {
    await open(tester);
    await fail(tester, WebResourceErrorType.connect);
    expect(platform.controller.loads, [labUrl]);
    expect(retry, findsNothing);
  });

  testWidgets('a crash after closing the lab is ignored', (tester) async {
    await open(tester);
    await tester.pumpWidget(const SizedBox());
    final loads = platform.controller.loads.length;
    await crash(tester);
    expect(platform.controller.loads, hasLength(loads));
    expect(tester.takeException(), isNull);
  });
}
