import 'package:network/network.dart';
import 'package:porhi/core/i18n/app_strings.dart';

/// Wording for request failures that carry no message from the server.
String networkErrorMessage(ApiResponseErrorType type, AppLanguage language) {
  return switch (type) {
    ApiResponseErrorType.noInternet => AppStrings.tr(
        'সংযোগ পাওয়া যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করো।',
        'Could not connect. Check your internet and try again.',
        language,
      ),
    ApiResponseErrorType.slowOrNoInternet => AppStrings.tr(
        'ইন্টারনেট সংযোগ ধীর। একটু পরে আবার চেষ্টা করো।',
        'Your connection is slow. Try again in a moment.',
        language,
      ),
    ApiResponseErrorType.serverError => AppStrings.tr(
        'সার্ভারে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করো।',
        'The server had a problem. Try again in a moment.',
        language,
      ),
    ApiResponseErrorType.response => AppStrings.tr(
        'তথ্য আনা যায়নি। আবার চেষ্টা করো।',
        'Could not load this. Please try again.',
        language,
      ),
  };
}
