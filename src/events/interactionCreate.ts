import { ModalSubmitInteraction, EmbedBuilder, Client, HexColorString, TextChannel } from 'discord.js'
import { getState } from 'robo.js'
import { PluginConfig } from './_start'

export default async (interaction: ModalSubmitInteraction, client: Client) => {
	const pluginOptions = getState('plugin-modals-options') as PluginConfig

	if (!interaction.isModalSubmit() || !pluginOptions) return

	const modalConfig = pluginOptions.modals?.find((modal) => modal.customId === interaction.customId)
	if (!modalConfig) return

	const hex = modalConfig.embed.hexcolour as HexColorString

	const embed = new EmbedBuilder().setTitle(`${modalConfig.embed.title}`).setColor(hex)

	modalConfig.inputs.forEach((input) => {
		const value = interaction.fields.getTextInputValue(input.customId)
		embed.addFields({ name: input.label, value })
	})

	const responseChannel = interaction.guild?.channels.cache.get(modalConfig.responseChannelId) as TextChannel

	if (!responseChannel || !responseChannel?.isTextBased()) return

	await responseChannel.send({ embeds: [embed] })

	await interaction.reply({ content: 'Your submission has been recorded!', ephemeral: true })
}
