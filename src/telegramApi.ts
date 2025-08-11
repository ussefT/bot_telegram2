import { Env,SendMessageOptions,InlineKeyboardButton } from "./types";

export class telegramApi {
	private token: string;

	constructor(private env: Env) {
		this.token = env.BOT_TOKEN;
	}

	async sendText(chatId: number | undefined, text: string, options: SendMessageOptions = {}): Promise<any> {
		const payload = {
			chat_id: chatId ,
			text: text,
			parse_mode: options.parseMode||'Markdown',
			disable_web_page_preview: options.disablePreview || false,
			disable_notification: options.silent || false,
			reply_to_message_id: options.replyTo,
			action:options.action||'typing',
			...(options.reply_markup ? { reply_markup: options.reply_markup } : {})
		};

		return this.sendMessage('sendMessage', payload);
	}

	async sendMenu(
		chatId: number,
		text: string,
		buttons: InlineKeyboardButton[][],
		options: SendMessageOptions = {}
	): Promise<any> {
		const keyboard = {
			inline_keyboard: buttons
		};

		const payload = {
			chat_id: chatId,
			text: text,
			parse_mode: 'Markdown',
			reply_markup: JSON.stringify(keyboard),
			...options
		};

		return this.sendMessage('sendMessage', payload);
	}

	async editText(
		chatId: number|undefined,
		messageId: number|undefined,
		text: string,
		buttons?: InlineKeyboardButton[][],
		options: SendMessageOptions = {}
	): Promise<any> {
		const keyboard = {
			inline_keyboard: buttons
		};
		const payload = {
			chat_id: chatId,
			message_id: messageId,
			text: text,
			parse_mode: options.parseMode || 'Markdown',
			reply_markup: JSON.stringify(keyboard),
			disable_web_page_preview: options.disablePreview || false,
			action:options.action||'typing',
			...options
		};

		return this.sendMessage('editMessageText', payload);
	}

	async deleteMessage(chatId: number, messageId: number): Promise<any> {
		const payload = {
			chat_id: chatId,
			message_id: messageId
		};
		return this.sendMessage('deleteMessage', payload);
	}

	async sendPhoto(
		chatId: number,
		photo: string,
		caption: string = '',
		options: SendMessageOptions = {}
	): Promise<any> {
		const payload = {
			chat_id: chatId,
			photo: photo,
			caption: caption,
			parse_mode: options.parseMode || 'Markdown',
			action:options.action||'upload_photo',
			...options
		};

		return this.sendMessage('sendPhoto', payload);
	}

	async sendDocument(
		chatId: number,
		document: string,
		caption: string = '',
		options: SendMessageOptions = {}
	): Promise<any> {
		const payload = {
			chat_id: chatId,
			document: document,
			caption: caption,
			parse_mode: options.parseMode || 'Markdown',
			action:options.action||'upload_document',
			...options
		};

		return this.sendMessage('sendDocument', payload);
	}

	async sendVideo(
		chatId: number,
		video: string,
		caption: string = '',
		options: SendMessageOptions = {}
	): Promise<any> {
		const payload = {
			chat_id: chatId,
			video: video,
			caption: caption,
			parse_mode: options.parseMode,
			action:options.action||'upload_video',
			...options
		};

		return this.sendMessage('sendVideo', payload);
	}

	async answerCallback(
		callbackId: string,
		text: string = '',
		showAlert: boolean = false
	): Promise<any> {
		const payload = {
			callback_query_id: callbackId,
			text: text,
			show_alert: showAlert
		};

		return this.sendMessage('answerCallbackQuery', payload);
	}

	private async sendMessage(method: string, payload: any): Promise<any> {
		const url = `https://api.telegram.org/bot${this.token}/${method}`;

		const response = await fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});

		const result:any = await response.json();


		if (!result.ok) {
			throw new Error(`Telegram API error: ${result.description}`);
		}
		return result;
	}

	formatText(text: string, format: 'bold' | 'italic' | 'code' | 'pre'): string {
		switch (format) {
			case 'bold': return `*${text}*`;
			case 'italic': return `_${text}_`;
			case 'code': return `\`${text}\``;
			case 'pre': return `\`\`\`${text}\`\`\``;
			default: return text;
		}
	}

	static createButtonRow(...buttons: { text: string; callback_data?: string }[]): InlineKeyboardButton[] {
		return buttons.map(btn => ({
			text: btn.text,
			callback_data: btn.callback_data || btn.text.toLowerCase().replace(/\s+/g, '_')
		}));
	}

	static createUrlButton(text: string, url: string): InlineKeyboardButton {
		return {
			text: text,
			url: url
		};
	}
}
