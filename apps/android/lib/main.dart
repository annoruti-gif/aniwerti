import 'package:flutter/material.dart';

void main() {
  runApp(const AniwertiApp());
}

class AniwertiApp extends StatelessWidget {
  const AniwertiApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ANIWERTI',
      theme: ThemeData(
        primaryColor: const Color(0xFF7C3AED),
        scaffoldBackgroundColor: const Color(0xFF100B18),
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('🎬 ANIWERTI'),
        backgroundColor: const Color(0xFF1A1228),
      ),
      body: const Center(
        child: Text('Coming Soon...'),
      ),
    );
  }
}
