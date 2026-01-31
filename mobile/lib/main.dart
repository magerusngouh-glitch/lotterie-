import 'package:flutter/material.dart';
import 'screens/dashboard_screen.dart';

void main() {
  runApp(const DavraneApp());
}

class DavraneApp extends StatelessWidget {
  const DavraneApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Programme DAVRANE',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0B8457),
          primary: const Color(0xFF0B8457),
          secondary: const Color(0xFFF4B400),
        ),
        scaffoldBackgroundColor: const Color(0xFFF6F7F8),
        useMaterial3: true,
      ),
      home: const DashboardScreen(),
    );
  }
}
