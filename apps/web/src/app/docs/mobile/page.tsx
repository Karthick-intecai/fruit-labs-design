import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Code } from '@/components/Code';

export const metadata: Metadata = { title: 'Flutter, Expo & React Native', description: "Download Fruit Design tokens for Flutter, Expo and React Native." };

export default function Mobile() {
  return (
    <>
      <PageHead crumb="Docs" color="grape" title="Flutter, Expo & React Native" lead={<>Take the Fruit Design tokens into your mobile app and build the widgets natively. There are no ready-made mobile components.</>} />
      <h2>Download</h2>
      <ul>
        <li><a href="/tokens/fruit_tokens.dart" download>fruit_tokens.dart</a>: Flutter</li>
        <li><a href="/tokens/fruit-tokens.ts" download>fruit-tokens.ts</a>: Expo and React Native</li>
        <li><a href="/tokens/tokens.json" download>tokens.json</a>: the source, for anything else</li>
      </ul>
      <p>Colours in light and dark, spacing and radius. For type use DM Sans; shadows are in tokens.json.</p>

      <h2>Flutter</h2>
      <Code>{`import 'package:flutter/material.dart';
import 'fruit_tokens.dart';

class FruitButton extends StatelessWidget {
  const FruitButton({super.key, required this.label, required this.onPressed});
  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final c = Theme.of(context).brightness == Brightness.dark
        ? FruitColors.dark
        : FruitColors.light;
    return FilledButton(
      onPressed: onPressed,
      style: FilledButton.styleFrom(
        backgroundColor: c.accent,
        foregroundColor: c.onAccent,
        minimumSize: const Size(64, 50),
        shape: const StadiumBorder(),
      ),
      child: Text(label),
    );
  }
}`}</Code>

      <h2>Expo and React Native</h2>
      <Code>{`import { Pressable, Text, useColorScheme } from 'react-native';
import { dark, light } from './fruit-tokens';

export function FruitButton({ title, onPress }) {
  const c = useColorScheme() === 'dark' ? dark : light;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => ({
        height: 50, paddingHorizontal: 22, borderRadius: 999,
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: c.accent, opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text style={{ color: c.onAccent, fontSize: 17, fontWeight: '600' }}>{title}</Text>
    </Pressable>
  );
}`}</Code>
      <p>Expo&apos;s DOM components (<code>&apos;use dom&apos;</code>) can also show the web components in a web view.</p>
      <h2>Ask your coding agent</h2>
      <p>Give it a component page (guidelines and props) plus the token file, and ask for a native version.</p>
    </>
  );
}
