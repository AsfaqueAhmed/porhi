import 'package:flutter_test/flutter_test.dart';
import 'package:network/network.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/i18n/network_error_message.dart';

void main() {
  tearDown(() => ErrorResponse.messageFor = null);

  test('network errors follow the language that is set right now', () {
    var language = AppLanguage.bn;
    ErrorResponse.messageFor = (type) => networkErrorMessage(type, language);

    for (final type in ApiResponseErrorType.values) {
      final message = ErrorResponse.byErrorType(errorType: type).message!;
      expect(message, matches(RegExp('[\u0980-\u09FF]')), reason: '$type');
      expect(message, isNot(matches(RegExp('[A-Za-z]'))), reason: '$type');
    }

    language = AppLanguage.en;
    expect(
      ErrorResponse.byErrorType(errorType: ApiResponseErrorType.noInternet)
          .message,
      'Could not connect. Check your internet and try again.',
    );
  });
}
