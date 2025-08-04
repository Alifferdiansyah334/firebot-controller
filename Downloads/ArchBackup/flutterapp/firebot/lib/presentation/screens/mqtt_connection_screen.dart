import 'package:flutter/material.dart';
import 'package:mqtt_client/mqtt_server_client.dart';

import '../../infrastructure/mqtt_service.dart';

class MqttConnectionPage extends StatefulWidget {
  final Function(MqttServerClient) onClientConnected;
  final MqttService mqttService;

  const MqttConnectionPage({
    super.key,
    required this.onClientConnected,
    required this.mqttService,
  });

  @override
  State<MqttConnectionPage> createState() => _MqttConnectionPageState();
}

class _MqttConnectionPageState extends State<MqttConnectionPage> {
  final TextEditingController _mqttUrlController = TextEditingController(text: 'ebff469b2bec48cfa1b5ec319e9d9cf8.s1.eu.hivemq.cloud');
  final TextEditingController _mqttPortController = TextEditingController(text: '8883');
  final TextEditingController _mqttUsernameController = TextEditingController(text: 'test123');
  final TextEditingController _mqttPasswordController = TextEditingController(text: 'Test1234');

  @override
  void initState() {
    super.initState();
    widget.mqttService.connectionStatus.addListener(_onMqttConnectionStatusChanged);
  }

  void _showSnackBar(String message, {bool isError = false}) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: isError ? Colors.redAccent : Colors.green,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      ),
    );
  }

  void _onMqttConnectionStatusChanged() {
    final status = widget.mqttService.connectionStatus.value;
    if (status == "Connected") {
      widget.onClientConnected(widget.mqttService.client!);
      _showSnackBar("MQTT Connected successfully!");
    } else if (status == "Disconnected") {
      _showSnackBar("MQTT Disconnected.", isError: true);
    }
    if (mounted) {
      setState(() {});
    }
  }

  @override
  void dispose() {
    _mqttUrlController.dispose();
    _mqttPortController.dispose();
    _mqttUsernameController.dispose();
    _mqttPasswordController.dispose();
    widget.mqttService.connectionStatus.removeListener(_onMqttConnectionStatusChanged);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final connectionStatus = widget.mqttService.connectionStatus.value;
    final isConnecting = connectionStatus == "Connecting...";
    final isConnected = connectionStatus == "Connected";
    final statusColor = isConnected
        ? Colors.green
        : isConnecting
            ? Colors.orangeAccent
            : Colors.redAccent;

    return GestureDetector(
      onTap: () => FocusScope.of(context).unfocus(),
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Card(
              elevation: 8,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              child: Padding(
                padding: const EdgeInsets.all(20.0),
                child: Column(
                  children: [
                    Text(
                      'Broker Configuration',
                      style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.bold),
                    ),
                    const SizedBox(height: 24),
                    _buildTextField(
                      controller: _mqttUrlController,
                      label: 'Broker Address',
                      icon: Icons.cloud_queue,
                      enabled: !isConnected && !isConnecting,
                    ),
                    const SizedBox(height: 16),
                    _buildTextField(
                      controller: _mqttPortController,
                      label: 'Port',
                      icon: Icons.settings_ethernet,
                      keyboardType: TextInputType.number,
                      enabled: !isConnected && !isConnecting,
                    ),
                    const SizedBox(height: 16),
                    _buildTextField(
                      controller: _mqttUsernameController,
                      label: 'Username',
                      icon: Icons.person_outline,
                      enabled: !isConnected && !isConnecting,
                    ),
                    const SizedBox(height: 16),
                    _buildTextField(
                      controller: _mqttPasswordController,
                      label: 'Password',
                      icon: Icons.lock_outline,
                      obscureText: true,
                      enabled: !isConnected && !isConnecting,
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 32),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.circle, color: statusColor, size: 16),
                const SizedBox(width: 12),
                Text(
                  'Status: $connectionStatus',
                  style: TextStyle(fontSize: 18, color: statusColor, fontWeight: FontWeight.w500),
                ),
              ],
            ),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              icon: isConnecting
                  ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 3, color: Colors.white))
                  : const Icon(Icons.cast_connected),
              label: Text(isConnecting ? 'Connecting...' : 'Connect'),
              onPressed: (isConnected || isConnecting)
                  ? null
                  : () {
                      FocusScope.of(context).unfocus();
                      widget.mqttService.connect(
                        _mqttUrlController.text,
                        _mqttPortController.text,
                        _mqttUsernameController.text,
                        _mqttPasswordController.text,
                      );
                    },
              style: ElevatedButton.styleFrom(
                padding: const EdgeInsets.symmetric(vertical: 16),
                textStyle: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
            ),
            const SizedBox(height: 16),
            ElevatedButton.icon(
              icon: const Icon(Icons.power_off_outlined),
              label: const Text('Disconnect'),
              onPressed: !isConnected ? null : widget.mqttService.disconnect,
              style: ElevatedButton.styleFrom(
                backgroundColor: Theme.of(context).colorScheme.surfaceVariant,
                foregroundColor: isConnected ? Colors.white : Colors.grey,
                padding: const EdgeInsets.symmetric(vertical: 16),
                textStyle: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildTextField({
    required TextEditingController controller,
    required String label,
    required IconData icon,
    bool obscureText = false,
    TextInputType? keyboardType,
    bool enabled = true,
  }) {
    return TextField(
      controller: controller,
      decoration: InputDecoration(
        labelText: label,
        border: const OutlineInputBorder(),
        prefixIcon: Icon(icon),
      ),
      obscureText: obscureText,
      keyboardType: keyboardType,
      enabled: enabled,
    );
  }
}
