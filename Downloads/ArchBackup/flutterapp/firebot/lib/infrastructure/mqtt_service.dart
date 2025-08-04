import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:mqtt_client/mqtt_client.dart';
import 'package:mqtt_client/mqtt_server_client.dart';

class MqttService {
  MqttServerClient? client;
  ValueNotifier<String> connectionStatus = ValueNotifier<String>("Disconnected");

  Future<void> connect(String url, String port, String username, String password) async {
    client = MqttServerClient(url, '');
    client!.port = int.parse(port);
    client!.logging(on: true);
    client!.secure = true;
    client!.securityContext = SecurityContext.defaultContext;
    client!.onConnected = onConnected;
    client!.onDisconnected = onDisconnected;
    client!.onUnsubscribed = onUnsubscribed;
    client!.onSubscribed = onSubscribed;
    client!.onSubscribeFail = onSubscribeFail;
    client!.pongCallback = pong;

    final connMess = MqttConnectMessage()
        .withClientIdentifier('Mqtt_MyClientUniqueId')
        .withWillTopic('willtopic') // If you set this you must set a will message
        .withWillMessage('My Will message')
        .startClean() // Non persistent session for testing
        .withWillQos(MqttQos.atLeastOnce)
        .authenticateAs(username, password);
    print('EXAMPLE::Mosquitto client connecting....');
    client!.connectionMessage = connMess;

    try {
      connectionStatus.value = "Connecting...";
      await client!.connect();
    } catch (e) {
      print('EXAMPLE::client exception - $e');
      disconnect();
    }
  }

  void onConnected() {
    print('EXAMPLE::OnConnected client callback - client connection was successful');
    connectionStatus.value = "Connected";
  }

  void onDisconnected() {
    print('EXAMPLE::OnDisconnected client callback - client disconnection');
    connectionStatus.value = "Disconnected";
  }

  void onSubscribed(String topic) {
    print('EXAMPLE::Subscription confirmed for topic $topic');
  }

  void onSubscribeFail(String topic) {
    print('EXAMPLE::Failed to subscribe topic $topic');
  }

  void onUnsubscribed(String? topic) {
    print('EXAMPLE::Unsubscribed topic $topic');
  }

  void pong() {
    print('EXAMPLE::Ping response client callback invoked');
  }

  void disconnect() {
    client!.disconnect();
  }

  void publish(String topic, String message) {
    if (client != null && client!.connectionStatus!.state == MqttConnectionState.connected) {
      final builder = MqttClientPayloadBuilder();
      builder.addString(message);
      client!.publishMessage(topic, MqttQos.atLeastOnce, builder.payload!);
    }
  }
}
