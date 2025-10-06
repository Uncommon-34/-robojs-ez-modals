// plugin.ts
import { Client, HexColorString } from 'discord.js'
import { setState } from 'robo.js'

export interface ModalInputConfig {
	customId: string
	label: string
	maxLength?: number
	minLength?: number
	placeholder?: string
	value?: string
	required?: boolean
	style: 'Short' | 'Paragraph'
}

export interface ModalConfig {
	customId: string
	title: string
	inputs: ModalInputConfig[]
	responseChannelId: string
	embed: embedData
}

export interface embedData {
	title: string
	hexcolour: HexColorString
}

export interface PluginConfig {
	modals?: ModalConfig[]
}

export let pluginOptions: PluginConfig = {}

export default async (_client: Client, options: PluginConfig) => {
	pluginOptions = options ?? {}
	setState('plugin-modals-options', pluginOptions)
}
