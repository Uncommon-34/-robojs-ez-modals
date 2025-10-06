import { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js'
import { getState } from 'robo.js'
import { PluginConfig } from './events/_start'

export function createModal(customId: string): ModalBuilder {
	const pluginOptions = getState('plugin-modals-options') as PluginConfig
	if (!pluginOptions || !pluginOptions.modals) {
		throw new Error('Modal configuration is not available.')
	}

	const config = pluginOptions.modals.find((modal) => modal.customId === customId)
	if (!config) {
		throw new Error(`Modal configuration for customId "${customId}" not found.`)
	}

	const modal = new ModalBuilder().setCustomId(config.customId).setTitle(config.title)

	const actionRows = config.inputs.map((input) => {
		const textInput = new TextInputBuilder()
			.setCustomId(input.customId)
			.setLabel(input.label)
			.setPlaceholder(input.placeholder ?? '')
			.setRequired(input.required ?? true)
			.setStyle(TextInputStyle[input.style])
			.setValue(input.value ?? '')

		if (input.maxLength) textInput.setMaxLength(input.maxLength)
		if (input.minLength) textInput.setMinLength(input.minLength)

		return new ActionRowBuilder<TextInputBuilder>().addComponents(textInput)
	})

	modal.addComponents(...actionRows)

	return modal
}
