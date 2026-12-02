// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { StartSdk } from '@start9labs/start-sdk'
import { manifest } from './manifest'

/**
 * Plumbing. DO NOT EDIT.
 *
 * The exported "sdk" const is used throughout this package codebase.
 */
export const sdk = StartSdk.of().withManifest(manifest).build(true)
