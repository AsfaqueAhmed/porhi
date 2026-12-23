import 'dart:async';
import 'dart:io';
import 'package:connectivity_plus/connectivity_plus.dart';

class NetworkService {
  late final StreamSubscription<List<ConnectivityResult>> _subscription;
  final StreamController<bool> isConnected = StreamController<bool>();

  /// Last connectivity the platform reported. Only a hint: changes made while
  /// the app is in the background may never arrive, so do not block on it.
  bool hasInternet = true;

  NetworkService() {
    _subscription =
        Connectivity().onConnectivityChanged.listen(_updateConnectionStatus);
  }

  void dispose() {
    _subscription.cancel();
  }

  Future<void> _updateConnectionStatus(List<ConnectivityResult> results) async {
    hasInternet = results.any((r) => r != ConnectivityResult.none);
    isConnected.add(hasInternet);
  }

  Future<bool> hasNetwork() async {
    try {
      final result = await InternetAddress.lookup('example.com');
      return result.isNotEmpty && result[0].rawAddress.isNotEmpty;
    } on SocketException catch (_) {
      return false;
    }
  }
}
