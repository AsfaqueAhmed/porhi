import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_math_fork/flutter_math.dart';
import 'package:porhi/app/env.dart';
import 'package:porhi/core/content/media_url_resolver.dart';
import 'package:porhi/core/content/rich_content_parser.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/widgets/interactive_lab/interactive_lab_card.dart';
import 'package:porhi/core/widgets/rich_content/audio_player_tile.dart';
import 'package:porhi/core/widgets/rich_content/image_lightbox_viewer.dart';
import 'package:porhi/core/widgets/rich_content/video_player_tile.dart';

typedef RichContentAudioBuilder =
    Widget Function(BuildContext context, String resolvedUrl, String title);

typedef RichContentVideoBuilder =
    Widget Function(BuildContext context, String resolvedUrl, String title);

typedef RichContentImageBuilder =
    Widget Function(BuildContext context, String resolvedUrl, String alt);

typedef RichContentInteractiveBuilder =
    Widget Function(
      BuildContext context,
      String? resolvedUrl,
      String? htmlContent,
      String title,
    );

typedef RichContentYoutubeBuilder =
    Widget Function(BuildContext context, String videoId, String title);

/// Renders lesson/question rich content (Markdown, callouts, tables, KaTeX,
/// images with lightbox, audio, video, YouTube, and interactive HTML labs).
class RichContentView extends StatelessWidget {
  final String? content;
  final EnvConfig? envConfig;
  final TextStyle? baseStyle;
  final ValueChanged<String>? onLinkTap;
  final RichContentAudioBuilder? audioBuilder;
  final RichContentVideoBuilder? videoBuilder;
  final RichContentImageBuilder? imageBuilder;
  final RichContentInteractiveBuilder? interactiveBuilder;
  final RichContentYoutubeBuilder? youtubeBuilder;

  const RichContentView({
    super.key,
    required this.content,
    this.envConfig,
    this.baseStyle,
    this.onLinkTap,
    this.audioBuilder,
    this.videoBuilder,
    this.imageBuilder,
    this.interactiveBuilder,
    this.youtubeBuilder,
  });

  @override
  Widget build(BuildContext context) {
    final raw = content;
    if (raw == null || raw.trim().isEmpty) {
      return const SizedBox.shrink();
    }

    final defaultTextStyle =
        baseStyle ??
        TextStyle(fontSize: 15, height: 1.6, color: PorhiTheme.slate700);

    final tokens = parseRichTokens(raw);
    final children = <Widget>[];

    for (final token in tokens) {
      switch (token) {
        case AudioContentToken(:final src, :final title):
          final resolved = resolvePorhiMediaUrl(src, envConfig: envConfig);
          children.add(
            audioBuilder != null
                ? audioBuilder!(context, resolved, title)
                : AudioPlayerTile(src: src, title: title, envConfig: envConfig),
          );
        case VideoContentToken(:final src, :final title):
          final resolved = resolvePorhiMediaUrl(src, envConfig: envConfig);
          children.add(
            videoBuilder != null
                ? videoBuilder!(context, resolved, title)
                : VideoPlayerTile(src: src, title: title, envConfig: envConfig),
          );
        case ImageContentToken(:final src, :final alt):
          final resolved = resolvePorhiMediaUrl(src, envConfig: envConfig);
          children.add(
            imageBuilder != null
                ? imageBuilder!(context, resolved, alt)
                : ImageLightboxViewer(src: src, alt: alt, envConfig: envConfig),
          );
        case YoutubeContentToken(:final videoId, :final title):
          children.add(
            youtubeBuilder != null
                ? youtubeBuilder!(context, videoId, title)
                : YoutubeVideoTile(videoId: videoId, title: title),
          );
        case InteractiveContentToken(:final src, :final html, :final title):
          final resolved = src.isNotEmpty
              ? resolvePorhiMediaUrl(src, envConfig: envConfig)
              : null;
          children.add(
            interactiveBuilder != null
                ? interactiveBuilder!(
                    context,
                    resolved,
                    html.isNotEmpty ? html : null,
                    title,
                  )
                : InteractiveLabCard(
                    widgetUrl: src.isNotEmpty ? src : null,
                    htmlContent: html.isNotEmpty ? html : null,
                    title: title.isNotEmpty
                        ? title
                        : 'ইন্টারেক্টিভ ল্যাব সিমুলেশন',
                    allowLocalFile: false,
                    envConfig: envConfig,
                  ),
          );
        case TextContentToken(:final text):
          final blocks = parseMarkdownBlocks(text);
          for (final block in blocks) {
            children.add(
              MarkdownBlockView(
                block: block,
                baseStyle: defaultTextStyle,
                onLinkTap: onLinkTap,
              ),
            );
          }
      }
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: children,
    );
  }
}

/// Renders a single parsed [MarkdownBlock].
class MarkdownBlockView extends StatelessWidget {
  final MarkdownBlock block;
  final TextStyle baseStyle;
  final ValueChanged<String>? onLinkTap;

  const MarkdownBlockView({
    super.key,
    required this.block,
    required this.baseStyle,
    this.onLinkTap,
  });

  @override
  Widget build(BuildContext context) {
    return switch (block) {
      HeadingBlock b => _buildHeading(b),
      DividerBlock _ => _buildDivider(),
      BlockquoteBlock b => _buildBlockquote(b),
      UnorderedListBlock b => _buildUnorderedList(b),
      OrderedListBlock b => _buildOrderedList(b),
      MathBlock b => _buildMathBlock(b),
      CodeBlock b => _buildCodeBlock(b),
      TableBlock b => _buildTable(b),
      ParagraphBlock b => Padding(
        padding: const EdgeInsets.symmetric(vertical: 5),
        child: LatexText(
          content: b.text,
          style: baseStyle,
          onLinkTap: onLinkTap,
        ),
      ),
    };
  }

  Widget _buildHeading(HeadingBlock b) {
    if (b.level == 1) {
      return Container(
        margin: const EdgeInsets.only(top: 12, bottom: 10),
        padding: const EdgeInsets.only(bottom: 8),
        decoration: BoxDecoration(
          border: Border(
            bottom: BorderSide(color: PorhiTheme.indigo50, width: 2),
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.bookmark_rounded,
                  size: 14,
                  color: PorhiTheme.indigo600,
                ),
                SizedBox(width: 4),
                Text(
                  'মূল বিষয়বস্তু',
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: PorhiTheme.indigo600,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 4),
            LatexText(
              content: b.text,
              style: baseStyle.copyWith(
                fontSize: 21,
                fontWeight: FontWeight.w800,
                color: PorhiTheme.slate900,
                height: 1.35,
              ),
              onLinkTap: onLinkTap,
            ),
          ],
        ),
      );
    }
    if (b.level == 2) {
      return Container(
        margin: const EdgeInsets.only(top: 12, bottom: 8),
        padding: const EdgeInsets.only(bottom: 6),
        decoration: BoxDecoration(
          border: Border(bottom: BorderSide(color: PorhiTheme.slate200)),
        ),
        child: LatexText(
          content: b.text,
          style: baseStyle.copyWith(
            fontSize: 18,
            fontWeight: FontWeight.w700,
            color: PorhiTheme.slate900,
            height: 1.35,
          ),
          onLinkTap: onLinkTap,
        ),
      );
    }
    if (b.level == 3) {
      return Padding(
        padding: const EdgeInsets.only(top: 10, bottom: 6),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Container(
              width: 4,
              height: 18,
              decoration: BoxDecoration(
                color: PorhiTheme.indigo600,
                borderRadius: BorderRadius.circular(4),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: LatexText(
                content: b.text,
                style: baseStyle.copyWith(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                  color: PorhiTheme.slate900,
                  height: 1.35,
                ),
                onLinkTap: onLinkTap,
              ),
            ),
          ],
        ),
      );
    }
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: LatexText(
        content: b.text,
        style: baseStyle.copyWith(
          fontSize: 15,
          fontWeight: FontWeight.w700,
          color: PorhiTheme.slate900,
        ),
        onLinkTap: onLinkTap,
      ),
    );
  }

  Widget _buildDivider() {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 14),
      child: Row(
        children: [
          Expanded(child: Divider(color: PorhiTheme.slate200)),
          Container(
            margin: const EdgeInsets.symmetric(horizontal: 10),
            width: 6,
            height: 6,
            decoration: BoxDecoration(
              color: PorhiTheme.indigo600.withValues(alpha: 0.6),
              shape: BoxShape.circle,
            ),
          ),
          Expanded(child: Divider(color: PorhiTheme.slate200)),
        ],
      ),
    );
  }

  Widget _buildBlockquote(BlockquoteBlock b) {
    final (
      Color bg,
      Color border,
      Color accent,
      Color textColor,
      IconData? icon,
    ) = switch (b.calloutKind) {
      CalloutKind.definition => (
        PorhiTheme.indigo50,
        PorhiTheme.indigo200,
        PorhiTheme.indigo600,
        PorhiTheme.slate900,
        Icons.auto_awesome_rounded,
      ),
      CalloutKind.tip => (
        PorhiTheme.amber50,
        PorhiTheme.amber200,
        PorhiTheme.amber500,
        PorhiTheme.amber800,
        Icons.lightbulb_rounded,
      ),
      CalloutKind.warning => (
        PorhiTheme.rose50,
        PorhiTheme.rose200,
        PorhiTheme.rose600,
        PorhiTheme.rose800,
        Icons.warning_amber_rounded,
      ),
      CalloutKind.normal => (
        PorhiTheme.slate50,
        PorhiTheme.slate200,
        PorhiTheme.slate400,
        PorhiTheme.slate700,
        null,
      ),
    };

    return Container(
      margin: const EdgeInsets.symmetric(vertical: 8),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: border),
      ),
      clipBehavior: Clip.antiAlias,
      child: IntrinsicHeight(
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Container(width: 4, color: accent),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    if (icon != null) ...[
                      Container(
                        width: 24,
                        height: 24,
                        decoration: BoxDecoration(
                          color: accent,
                          borderRadius: BorderRadius.circular(7),
                        ),
                        child: Icon(icon, size: 14, color: PorhiTheme.onBrand),
                      ),
                      const SizedBox(width: 10),
                    ],
                    Expanded(
                      child: LatexText(
                        content: b.text,
                        style: baseStyle.copyWith(color: textColor),
                        onLinkTap: onLinkTap,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildUnorderedList(UnorderedListBlock b) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: b.items
            .map(
              (item) => Padding(
                padding: const EdgeInsets.symmetric(vertical: 4),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      margin: const EdgeInsets.only(top: 8, right: 10),
                      width: 7,
                      height: 7,
                      decoration: BoxDecoration(
                        color: PorhiTheme.indigo600,
                        shape: BoxShape.circle,
                      ),
                    ),
                    Expanded(
                      child: LatexText(
                        content: item,
                        style: baseStyle,
                        onLinkTap: onLinkTap,
                      ),
                    ),
                  ],
                ),
              ),
            )
            .toList(),
      ),
    );
  }

  Widget _buildOrderedList(OrderedListBlock b) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: b.items
            .map(
              (item) => Padding(
                padding: const EdgeInsets.symmetric(vertical: 4),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      margin: const EdgeInsets.only(top: 2, right: 10),
                      constraints: const BoxConstraints(
                        minWidth: 22,
                        minHeight: 22,
                      ),
                      padding: const EdgeInsets.symmetric(
                        horizontal: 5,
                        vertical: 2,
                      ),
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color: PorhiTheme.indigo50,
                        borderRadius: BorderRadius.circular(6),
                        border: Border.all(color: PorhiTheme.indigo200),
                      ),
                      child: Text(
                        item.num,
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: PorhiTheme.indigo700,
                        ),
                      ),
                    ),
                    Expanded(
                      child: LatexText(
                        content: item.text,
                        style: baseStyle,
                        onLinkTap: onLinkTap,
                      ),
                    ),
                  ],
                ),
              ),
            )
            .toList(),
      ),
    );
  }

  Widget _buildMathBlock(MathBlock b) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 8),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: PorhiTheme.slate50,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: PorhiTheme.slate200),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: _SafeMathView(
          math: b.math,
          raw: '\$\$${b.math}\$\$',
          display: true,
          style: baseStyle.copyWith(color: PorhiTheme.slate900),
        ),
      ),
    );
  }

  Widget _buildCodeBlock(CodeBlock b) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 8),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: PorhiTheme.slate900,
        borderRadius: BorderRadius.circular(12),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: SelectableText(
          b.code,
          style: TextStyle(
            fontFamily: 'monospace',
            fontSize: 13,
            color: PorhiTheme.slate100,
            height: 1.5,
          ),
        ),
      ),
    );
  }

  Widget _buildTable(TableBlock b) {
    if (b.headers.isEmpty) return const SizedBox.shrink();
    final colCount = b.headers.length;

    return Container(
      margin: const EdgeInsets.symmetric(vertical: 10),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: PorhiTheme.slate200),
      ),
      clipBehavior: Clip.antiAlias,
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Table(
          defaultColumnWidth: const IntrinsicColumnWidth(),
          border: TableBorder.symmetric(
            inside: BorderSide(color: PorhiTheme.slate200, width: 0.75),
          ),
          children: [
            TableRow(
              decoration: BoxDecoration(color: PorhiTheme.slate100),
              children: b.headers
                  .map(
                    (h) => Padding(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 10,
                      ),
                      child: LatexText(
                        content: h,
                        style: baseStyle.copyWith(
                          fontSize: 13,
                          fontWeight: FontWeight.w700,
                          color: PorhiTheme.slate900,
                        ),
                        onLinkTap: onLinkTap,
                      ),
                    ),
                  )
                  .toList(),
            ),
            for (var rIdx = 0; rIdx < b.rows.length; rIdx++)
              TableRow(
                decoration: BoxDecoration(
                  color: rIdx.isOdd ? PorhiTheme.slate50 : PorhiTheme.surface,
                ),
                children: List.generate(colCount, (cIdx) {
                  final cell = cIdx < b.rows[rIdx].length
                      ? b.rows[rIdx][cIdx]
                      : '';
                  return Padding(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 8,
                    ),
                    child: LatexText(
                      content: cell,
                      style: baseStyle.copyWith(fontSize: 13),
                      onLinkTap: onLinkTap,
                    ),
                  );
                }),
              ),
          ],
        ),
      ),
    );
  }
}

/// Renders inline Markdown + KaTeX (`$$...$$` and `$...$`) with safe error fallback.
class LatexText extends StatelessWidget {
  final String content;
  final TextStyle style;
  final ValueChanged<String>? onLinkTap;

  const LatexText({
    super.key,
    required this.content,
    required this.style,
    this.onLinkTap,
  });

  @override
  Widget build(BuildContext context) {
    if (content.isEmpty) return const SizedBox.shrink();

    if (content.contains(r'$$')) {
      final segments = parseLatexSegments(content);
      final hasBlock = segments.any((s) => s.type == LatexSegmentType.block);
      if (!hasBlock) {
        return _buildInlineRichText(content);
      }

      final children = <Widget>[];
      final inlineRun = <InlineSpan>[];

      void flushInlineRun() {
        if (inlineRun.isEmpty) return;
        children.add(
          Text.rich(
            TextSpan(style: style, children: List<InlineSpan>.from(inlineRun)),
          ),
        );
        inlineRun.clear();
      }

      for (final seg in segments) {
        switch (seg.type) {
          case LatexSegmentType.block:
            flushInlineRun();
            children.add(
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 6),
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: _SafeMathView(
                    math: seg.math,
                    raw: seg.raw,
                    display: true,
                    style: style,
                  ),
                ),
              ),
            );
          case LatexSegmentType.inline:
            inlineRun.addAll(_buildMathSpans(seg.math, seg.raw, style));
          case LatexSegmentType.text:
            if (seg.raw.trim().isEmpty && inlineRun.isEmpty) {
              continue;
            }
            inlineRun.addAll(
              _buildInlineSpans(parseInlineTokens(seg.raw), style),
            );
        }
      }
      flushInlineRun();

      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: children,
      );
    }

    return _buildInlineRichText(content);
  }

  Widget _buildInlineRichText(String text) {
    final tokens = parseInlineTokens(text);
    if (tokens.isEmpty) return const SizedBox.shrink();
    if (tokens.length == 1 && tokens.first.type == InlineTokenType.text) {
      return Text(tokens.first.raw, style: style);
    }

    return Text.rich(
      TextSpan(style: style, children: _buildInlineSpans(tokens, style)),
    );
  }

  List<InlineSpan> _buildInlineSpans(
    List<InlineToken> tokens,
    TextStyle currentStyle,
  ) {
    final spans = <InlineSpan>[];

    for (final token in tokens) {
      switch (token.type) {
        case InlineTokenType.text:
          spans.add(TextSpan(text: token.raw, style: currentStyle));
        case InlineTokenType.bold:
          final boldStyle = currentStyle.copyWith(fontWeight: FontWeight.w700);
          final inner = parseInlineTokens(token.content);
          if (inner.isEmpty) {
            spans.add(TextSpan(text: token.content, style: boldStyle));
          } else {
            spans.addAll(_buildInlineSpans(inner, boldStyle));
          }
        case InlineTokenType.italic:
          final italicStyle = currentStyle.copyWith(
            fontStyle: FontStyle.italic,
          );
          final inner = parseInlineTokens(token.content);
          if (inner.isEmpty) {
            spans.add(TextSpan(text: token.content, style: italicStyle));
          } else {
            spans.addAll(_buildInlineSpans(inner, italicStyle));
          }
        case InlineTokenType.code:
          spans.add(
            WidgetSpan(
              alignment: PlaceholderAlignment.middle,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
                margin: const EdgeInsets.symmetric(horizontal: 2),
                decoration: BoxDecoration(
                  color: PorhiTheme.indigo50,
                  borderRadius: BorderRadius.circular(5),
                  border: Border.all(color: PorhiTheme.indigo200),
                ),
                child: Text(
                  token.content,
                  style: currentStyle.copyWith(
                    fontFamily: 'monospace',
                    fontSize: (currentStyle.fontSize ?? 15) * 0.85,
                    fontWeight: FontWeight.w600,
                    color: PorhiTheme.indigo700,
                  ),
                ),
              ),
            ),
          );
        case InlineTokenType.math:
          spans.addAll(_buildMathSpans(token.content, token.raw, currentStyle));
        case InlineTokenType.link:
          final validUri = onLinkTap != null
              ? tryParseAllowedWebUri(token.href)
              : null;
          if (validUri != null) {
            spans.add(
              WidgetSpan(
                alignment: PlaceholderAlignment.baseline,
                baseline: TextBaseline.alphabetic,
                child: GestureDetector(
                  onTap: () => onLinkTap!.call(validUri.toString()),
                  child: Text(
                    token.content,
                    style: currentStyle.copyWith(
                      color: PorhiTheme.indigo600,
                      fontWeight: FontWeight.w600,
                      decoration: TextDecoration.underline,
                    ),
                  ),
                ),
              ),
            );
          } else {
            spans.add(TextSpan(text: token.content, style: currentStyle));
          }
      }
    }

    return spans;
  }
}

/// Long formulas become several spans, so they wrap after `=` or `+` instead
/// of running off the screen. A piece that is still too wide is scaled down.
List<InlineSpan> _buildMathSpans(
  String math,
  String raw,
  TextStyle currentStyle,
) {
  InlineSpan span(Widget child, {double left = 2, double right = 2}) {
    return WidgetSpan(
      alignment: PlaceholderAlignment.middle,
      child: Padding(
        padding: EdgeInsets.only(left: left, right: right),
        child: child,
      ),
    );
  }

  if (_hasBengali(math)) return _buildBengaliMathSpans(math, currentStyle);

  if (math.length > _unbrokenMathLength) {
    final pieces = [
      for (final source in _splitFormula(math.trim()))
        (
          source: source,
          view: Math.tex(
            source,
            mathStyle: MathStyle.text,
            textStyle: currentStyle,
          ),
        ),
    ];
    if (pieces.every((piece) => piece.view.parseError == null)) {
      return [
        for (final (index, piece) in pieces.indexed)
          span(
            _fitted(piece.source, currentStyle, piece.view),
            left: index == 0 ? 2 : 0,
            right: index == pieces.length - 1 ? 2 : 0,
          ),
      ];
    }
  }

  return [
    span(
      _fitted(
        math,
        currentStyle,
        _SafeMathView(
          math: math,
          raw: raw,
          display: false,
          style: currentStyle,
        ),
      ),
    ),
  ];
}

/// flutter_math paints Bengali text one code point at a time, which breaks
/// conjuncts. So the Bengali parts of a formula become normal text, and the
/// parts between them stay real formulas.
List<InlineSpan> _buildBengaliMathSpans(String math, TextStyle style) {
  final spans = <InlineSpan>[];
  var start = 0;

  void addMath(int end) {
    var source = math.substring(start, end).replaceAll(_edgeSpacing, '').trim();
    if (source.isEmpty) return;
    if (_hasBengali(source)) {
      spans.add(TextSpan(text: _cleanMathText(source), style: style));
      return;
    }
    // Keep the spacing of an operator that sat next to the removed text.
    if (_startsWithOperator.hasMatch(source)) source = '{}$source';
    if (_endsWithOperator.hasMatch(source)) source = '$source{}';
    spans.addAll(_buildMathSpans(source, source, style));
  }

  for (var i = 0; i < math.length; i++) {
    if (math[i] == '{') {
      final group = _readLatexGroup(math, i);
      if (group != null) i = group.end - 1;
      continue;
    }
    if (math[i] != r'\') continue;

    final command = _bengaliCommand.matchAsPrefix(math, i);
    if (command == null) {
      i++; // Skip the escaped character, so `\{` does not open a group.
      continue;
    }
    final first = _readLatexGroup(math, _skipWhitespace(math, command.end));
    if (first == null) continue;

    if (command.group(1) == 'text') {
      if (_hasBengali(first.content)) {
        addMath(i);
        spans.add(TextSpan(text: first.content, style: style));
        start = first.end;
      }
      i = first.end - 1;
      continue;
    }

    final second = _readLatexGroup(math, _skipWhitespace(math, first.end));
    if (second == null) continue;
    if (_hasBengali(first.content + second.content)) {
      addMath(i);
      spans.add(
        WidgetSpan(
          alignment: PlaceholderAlignment.middle,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 4),
            child: _BengaliFraction(
              numerator: first.content,
              denominator: second.content,
              style: style,
            ),
          ),
        ),
      );
      start = second.end;
    }
    i = second.end - 1;
  }
  addMath(math.length);
  return spans;
}

/// Spacing commands at either end; the words beside a formula space themselves.
final _edgeSpacing = RegExp(
  r'^(?:\s|\\[ ,;:]|\\q?quad(?![a-zA-Z]))+|(?:\s|\\[ ,;:]|\\q?quad)+$',
);
final _bengaliCommand = RegExp(r'\\(text|[dt]?frac)(?![a-zA-Z])');
final _startsWithOperator = RegExp(
  r'^(?:[=<>+\-]|\\(?:times|cdot|div|pm|leq?|geq?|neq?|approx|in|cup|cap)(?![a-zA-Z]))',
);
final _endsWithOperator = RegExp(
  r'(?:[=<>+\-]|\\(?:times|cdot|div|pm|leq?|geq?|neq?|approx|in|cup|cap))$',
);

class _BengaliFraction extends StatelessWidget {
  final String numerator;
  final String denominator;
  final TextStyle style;

  const _BengaliFraction({
    required this.numerator,
    required this.denominator,
    required this.style,
  });

  @override
  Widget build(BuildContext context) {
    Widget line(String math) => Text.rich(
      TextSpan(style: style, children: _buildMathSpans(math, math, style)),
      textAlign: TextAlign.center,
    );

    return IntrinsicWidth(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: <Widget>[
          line(numerator),
          const Padding(
            padding: EdgeInsets.symmetric(vertical: 3),
            child: Divider(height: 1, thickness: 1),
          ),
          line(denominator),
        ],
      ),
    );
  }
}

/// LaTeX source length up to which an inline formula is kept on one line.
const _unbrokenMathLength = 24;

/// Shrinks a formula that is wider than the screen, and gives table columns a
/// width for the formulas that cannot report their own.
Widget _fitted(String math, TextStyle style, Widget child) {
  final fitted = FittedBox(fit: BoxFit.scaleDown, child: child);
  if (!_unmeasurable.hasMatch(math)) return fitted;
  final visible = math
      .replaceAll(RegExp(r'\\(?:left|right|[dt]?frac|sqrt|text|dot)'), '')
      .replaceAll(RegExp(r'\\[a-zA-Z]+'), 'x')
      .replaceAll(RegExp(r'[{}\\\s^_]'), '');
  final width = (visible.length + 1.5) * (style.fontSize ?? 15) * 0.7;
  return _KnownIntrinsicWidth(width: width, child: fitted);
}

/// flutter_math lays these out with a LayoutBuilder, which has no intrinsic
/// width, so a table holding one would fail to lay out.
final _unmeasurable = RegExp(
  r'\\(?:left|binom|sqrt|dot|ddot|bar|hat|vec|tilde|overline|underline|widehat|'
  r'overrightarrow|overbrace|underbrace)(?![a-zA-Z])',
);

class _KnownIntrinsicWidth extends SingleChildRenderObjectWidget {
  final double width;

  const _KnownIntrinsicWidth({required this.width, required super.child});

  @override
  RenderObject createRenderObject(BuildContext context) =>
      _RenderKnownIntrinsicWidth(width);

  @override
  void updateRenderObject(
    BuildContext context,
    _RenderKnownIntrinsicWidth renderObject,
  ) {
    renderObject.width = width;
  }
}

class _RenderKnownIntrinsicWidth extends RenderProxyBox {
  _RenderKnownIntrinsicWidth(this._width);

  double _width;

  set width(double value) {
    if (value == _width) return;
    _width = value;
    markNeedsLayout();
  }

  @override
  double computeMinIntrinsicWidth(double height) => _width;

  @override
  double computeMaxIntrinsicWidth(double height) => _width;
}

final _formulaToken = RegExp(r'\\[a-zA-Z]+|\\.|\s+|.', dotAll: true);

const _breakableOperators = <String>{
  '=', '<', '>', '+', '-', r'\times', r'\cdot', r'\div', r'\pm', //
  r'\le', r'\leq', r'\ge', r'\geq', r'\ne', r'\neq', r'\approx',
  r'\Rightarrow', r'\cup', r'\cap',
};

/// Splits a formula into pieces that can sit on separate lines: after an
/// operator, or after a comma between the elements of a listed set.
/// The `{}` left beside each cut keeps the operator's normal spacing.
List<String> _splitFormula(String math) {
  if (math.contains(r'\begin')) return [math];
  final pieces = <String>[];
  final piece = StringBuffer();
  var groups = 0, delimiters = 0, sets = 0, brackets = 0;
  var afterOperand = false;

  void cut(String end) {
    pieces.add('$piece$end');
    piece
      ..clear()
      ..write('{}');
  }

  for (final match in _formulaToken.allMatches(math)) {
    final token = match.group(0)!;
    piece.write(token);
    if (token.trim().isEmpty) continue;

    switch (token) {
      case '{':
        groups++;
      case '}':
        groups--;
      case r'\left':
        delimiters++;
      case r'\right':
        delimiters--;
      case r'\{':
        sets++;
      case r'\}':
        sets--;
      case '(':
        brackets++;
      case ')':
        brackets--;
    }

    final isOperator = _breakableOperators.contains(token);
    if (groups == 0 && delimiters == 0) {
      // A minus with nothing before it is a sign and stays with its number.
      if (isOperator && afterOperand) cut('{}');
      if (token == ',' && sets == 1 && brackets == 0) cut(r'\ ');
    }
    afterOperand =
        !isOperator && token != '(' && token != ',' && token != r'\{';
  }

  if (piece.toString() != '{}') pieces.add(piece.toString());
  return pieces;
}

bool _hasBengali(String value) => RegExp(r'[\u0980-\u09FF]').hasMatch(value);

class _SafeMathView extends StatelessWidget {
  final String math;
  final String raw;
  final bool display;
  final TextStyle style;

  const _SafeMathView({
    required this.math,
    required this.raw,
    required this.display,
    required this.style,
  });

  Widget _fallback() {
    return Text(
      raw,
      style: style.copyWith(fontFamily: 'monospace', color: PorhiTheme.rose600),
    );
  }

  @override
  Widget build(BuildContext context) {
    final trimmed = math.trim();
    if (trimmed.isEmpty) {
      return Text(raw, style: style);
    }

    if (RegExp(
      r'^\\?(?:x?r?ightarrow|longrightarrow|to|ightarrow|rightarrow)$',
    ).hasMatch(trimmed)) {
      return Text('→', style: style);
    }
    if (RegExp(r'^\\?(?:leftarrow|longleftarrow)$').hasMatch(trimmed)) {
      return Text('←', style: style);
    }

    if (_hasBengali(trimmed)) {
      return Text.rich(
        TextSpan(
          style: style,
          children: _buildBengaliMathSpans(trimmed, style),
        ),
      );
    }

    try {
      return Math.tex(
        trimmed,
        mathStyle: display ? MathStyle.display : MathStyle.text,
        textStyle: style,
        onErrorFallback: (_) => _fallback(),
      );
    } catch (_) {
      return _fallback();
    }
  }
}

int _skipWhitespace(String value, int index) {
  while (index < value.length && value[index].trim().isEmpty) {
    index++;
  }
  return index;
}

({String content, int end})? _readLatexGroup(String value, int openIndex) {
  if (openIndex >= value.length || value[openIndex] != '{') return null;
  var depth = 0;
  for (var index = openIndex; index < value.length; index++) {
    final char = value[index];
    if (char == '{') depth++;
    if (char == '}') {
      depth--;
      if (depth == 0) {
        return (content: value.substring(openIndex + 1, index), end: index + 1);
      }
    }
  }
  return null;
}

const _superscripts = <String, String>{
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', //
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

String _cleanMathText(String value) {
  // Set braces survive the removal of LaTeX grouping braces below.
  const openBrace = '\uE000';
  const closeBrace = '\uE001';
  return value
      .replaceAll(r'\{', openBrace)
      .replaceAll(r'\}', closeBrace)
      .replaceAllMapped(
        RegExp(r'\^(?:\{(\d+)\}|(\d))'),
        (match) => (match.group(1) ?? match.group(2)!)
            .split('')
            .map((digit) => _superscripts[digit])
            .join(),
      )
      .replaceAllMapped(
        RegExp(r'\\(?:text|textrm|textnormal|mathrm|operatorname)\{([^{}]*)\}'),
        (match) => match.group(1) ?? '',
      )
      .replaceAll(RegExp(r'\\notin(?![a-zA-Z])'), '∉')
      .replaceAll(RegExp(r'\\in(?![a-zA-Z])'), '∈')
      .replaceAll(RegExp(r'\\le(?![a-zA-Z])'), '≤')
      .replaceAll(RegExp(r'\\ge(?![a-zA-Z])'), '≥')
      .replaceAll(r'\ ', ' ')
      .replaceAll(r'\,', ' ')
      .replaceAll(r'\;', ' ')
      .replaceAll(r'\quad', '  ')
      .replaceAll(r'\times', '×')
      .replaceAll(r'\cdot', '·')
      .replaceAll(r'\pi', 'π')
      .replaceAll(r'\approx', '≈')
      .replaceAll(r'\leq', '≤')
      .replaceAll(r'\geq', '≥')
      .replaceAll(r'\longrightarrow', '→')
      .replaceAll(r'\rightarrow', '→')
      .replaceAll(r'\to', '→')
      .replaceAll(r'\leftarrow', '←')
      .replaceAll(r'\longleftarrow', '←')
      .replaceAll(r'\leftrightarrow', '↔')
      .replaceAll(r'\Rightarrow', '⇒')
      .replaceAll(r'\Leftarrow', '⇐')
      .replaceAll(r'\uparrow', '↑')
      .replaceAll(r'\downarrow', '↓')
      .replaceAll(r'\pm', '±')
      .replaceAll(r'\neq', '≠')
      .replaceAll(r'\Delta', 'Δ')
      .replaceAll(RegExp(r'\\?x?r?ightarrow'), '→')
      .replaceAll('ightarrow', '→')
      .replaceAll(r'\left', '')
      .replaceAll(r'\right', '')
      .replaceAll(
        RegExp(r'\\(?:text|textrm|textnormal|mathrm|operatorname)'),
        '',
      )
      .replaceAll(RegExp(r'[{}]'), '')
      .replaceAll(openBrace, '{')
      .replaceAll(closeBrace, '}')
      .replaceAll(RegExp(' {2,}'), ' ')
      .trim();
}
