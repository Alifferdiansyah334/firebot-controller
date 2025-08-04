import 'dart:convert';
import 'dart:async';

import 'package:flutter/material.dart';
import '../../infrastructure/mqtt_service.dart';

class DpadPage extends StatefulWidget {
  final MqttService mqttService;
  const DpadPage({super.key, required this.mqttService});

  @override
  State<DpadPage> createState() => _DpadPageState();
}

class _DpadPageState extends State<DpadPage> {
  bool _isFanOn = false;
  bool _isHonkOn = false;
  String? _lastDirection;

  void _publish(String topic, String message) {
    widget.mqttService.publish(topic, message);
  }

  void _onButtonPressed(String direction) {
    if (_lastDirection == direction) return; // Avoid sending duplicate messages
    _lastDirection = direction;
    final message = jsonEncode({'movement': direction});
    _publish('topic/movement', message);
  }

  void _onButtonReleased() {
    _lastDirection = null;
    final message = jsonEncode({'movement': 'idle'});
    _publish('topic/movement', message);
  }

  void _toggleAction(String actionType) {
    setState(() {
      String action;
      if (actionType == 'Fan') {
        _isFanOn = !_isFanOn;
        action = _isFanOn ? 'fan' : 'fanOff';
      } else {
        _isHonkOn = !_isHonkOn;
        action = _isHonkOn ? 'buzz' : 'buzzOff';
      }
      final message = jsonEncode({'action': action});
      _publish('topic/action', message);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24.0),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          _buildActionButtons(),
          _buildDpad(context),
        ],
      ),
    );
  }

  Widget _buildActionButtons() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceAround,
      children: [
        _buildActionButton(
          label: 'Fan',
          icon: Icons.ac_unit,
          color: _isFanOn ? Colors.cyan.shade700 : Theme.of(context).colorScheme.surfaceVariant,
          isActive: _isFanOn,
          onPressed: () => _toggleAction('Fan'),
        ),
        _buildActionButton(
          label: 'Honk',
          icon: Icons.campaign_outlined,
          color: _isHonkOn ? Colors.purpleAccent.shade400 : Theme.of(context).colorScheme.surfaceVariant,
          isActive: _isHonkOn,
          onPressed: () => _toggleAction('Honk'),
        ),
      ],
    );
  }

  Widget _buildActionButton({
    required String label,
    required IconData icon,
    required Color color,
    required bool isActive,
    required VoidCallback onPressed,
  }) {
    return Column(
      children: [
        ElevatedButton(
          onPressed: onPressed,
          style: ElevatedButton.styleFrom(
            backgroundColor: color,
            shape: const CircleBorder(),
            padding: const EdgeInsets.all(24),
            elevation: isActive ? 10 : 2,
            shadowColor: color.withOpacity(0.8),
          ),
          child: Icon(icon, size: 36, color: Colors.white),
        ),
        const SizedBox(height: 8),
        Text(label, style: const TextStyle(fontWeight: FontWeight.bold)),
      ],
    );
  }

  Widget _buildDpad(BuildContext context) {
    return Container(
      width: 250,
      height: 250,
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surfaceVariant.withOpacity(0.5),
        borderRadius: BorderRadius.circular(125),
      ),
      child: Center(
        child: SizedBox(
          width: 240,
          height: 240,
          child: Stack(
            children: [
              Align(
                alignment: Alignment.center,
                child: Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.background,
                    shape: BoxShape.circle,
                  ),
                ),
              ),
              Align(
                alignment: Alignment.topCenter,
                child: _buildDpadButton(context, 'forward', Icons.arrow_upward),
              ),
              Align(
                alignment: Alignment.centerLeft,
                child: _buildDpadButton(context, 'left', Icons.arrow_back),
              ),
              Align(
                alignment: Alignment.centerRight,
                child: _buildDpadButton(context, 'right', Icons.arrow_forward),
              ),
              Align(
                alignment: Alignment.bottomCenter,
                child: _buildDpadButton(context, 'backward', Icons.arrow_downward),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDpadButton(BuildContext context, String direction, IconData icon) {
    return Listener(
      onPointerDown: (_) => _onButtonPressed(direction),
      onPointerUp: (_) => _onButtonReleased(),
      onPointerCancel: (_) => _onButtonReleased(),
      child: Container(
        width: 80,
        height: 80,
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surfaceVariant,
          borderRadius: _getBorderRadius(direction),
        ),
        child: Icon(icon, size: 36, color: Colors.white70),
      ),
    );
  }

  BorderRadius _getBorderRadius(String direction) {
    switch (direction) {
      case 'forward':
        return const BorderRadius.only(topLeft: Radius.circular(40), topRight: Radius.circular(40));
      case 'left':
        return const BorderRadius.only(topLeft: Radius.circular(40), bottomLeft: Radius.circular(40));
      case 'right':
        return const BorderRadius.only(topRight: Radius.circular(40), bottomRight: Radius.circular(40));
      case 'backward':
        return const BorderRadius.only(bottomLeft: Radius.circular(40), bottomRight: Radius.circular(40));
      default:
        return BorderRadius.zero;
    }
  }
}