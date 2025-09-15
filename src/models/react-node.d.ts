// src/models/react-node.d.ts
import type { ComponentType } from 'react';

export type ComponentInput<P = Record<string, unknown>> =
  | string
  | ComponentType<P>;
  // или ComponentType<Props> для компонентов  React

export type AnyProps = Record<string, unknown>;
