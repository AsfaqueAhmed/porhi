import 'package:flutter/material.dart';
import 'package:porhi/core/theme/porhi_theme.dart';

/// The icon and hue that stand for a school subject in every theme.
enum SubjectLook {
  physics(Icons.bolt_rounded, 215),
  chemistry(Icons.science_rounded, 285),
  biology(Icons.eco_rounded, 145),
  higherMath(Icons.functions_rounded, 245),
  math(Icons.calculate_rounded, 25),
  ict(Icons.computer_rounded, 192),
  society(Icons.public_rounded, 172),
  science(Icons.biotech_rounded, 320),
  other(Icons.menu_book_rounded, null);

  const SubjectLook(this.icon, this._hue);

  final IconData icon;
  final double? _hue;

  /// Picks a look from the subject id, such as `sub_ssc_higher_math`.
  static SubjectLook of(String subjectId) {
    final id = subjectId.toLowerCase();
    if (id.contains('physics')) return physics;
    if (id.contains('chemistry')) return chemistry;
    if (id.contains('biology')) return biology;
    if (id.contains('higher_math')) return higherMath;
    if (id.contains('math')) return math;
    if (id.contains('ict')) return ict;
    if (id.contains('bgs')) return society;
    if (id.contains('science')) return science;
    return other;
  }

  Color get background => switch (_hue) {
    null => PorhiTheme.indigo50,
    final hue => HSLColor.fromAHSL(
      1,
      hue,
      PorhiTheme.palette.isDark ? 0.32 : 0.62,
      PorhiTheme.palette.isDark ? 0.2 : 0.93,
    ).toColor(),
  };

  Color get foreground => switch (_hue) {
    null => PorhiTheme.indigo700,
    final hue => HSLColor.fromAHSL(
      1,
      hue,
      0.6,
      PorhiTheme.palette.isDark ? 0.8 : 0.3,
    ).toColor(),
  };
}

class SubjectIcon extends StatelessWidget {
  final String subjectId;
  final double size;
  final bool enabled;

  const SubjectIcon({
    super.key,
    required this.subjectId,
    this.size = 52,
    this.enabled = true,
  });

  @override
  Widget build(BuildContext context) {
    final look = SubjectLook.of(subjectId);
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: enabled ? look.background : PorhiTheme.slate100,
        borderRadius: BorderRadius.circular(size * 0.3),
      ),
      child: Icon(
        look.icon,
        size: size * 0.5,
        color: enabled ? look.foreground : PorhiTheme.slate500,
      ),
    );
  }
}
