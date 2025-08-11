/*

Export Types in Here

*/
export interface Env {
	BOT_TOKEN: string;
	ADMIN_ID: string;
	WORKER_URL: string;
	HUG_TOKEN:string;
	bind:KVNamespace
}

export interface InlineKeyboardButton {
	text: string;
	callback_data?: string;
	url?: string;
}


export interface TelegramChat {
	id: number;
	type: 'private' | 'group' | 'supergroup' | 'channel';
	title?: string;
	username?: string;
	first_name?: string;
	last_name?: string;
}

export interface TelegramPhotoSize {
	file_id: string;
	file_unique_id: string;
	width: number;
	height: number;
	file_size?: number;
}

export interface TelegramVideo {
	file_id: string;
	file_unique_id: string;
	width: number;
	height: number;
	duration: number;
	thumb?: TelegramPhotoSize;
	file_name?: string;
	mime_type?: string;
	file_size?: number;
}

export interface TelegramDocument {
	file_id: string;
	file_unique_id: string;
	thumb?: TelegramPhotoSize;
	file_name?: string;
	mime_type?: string;
	file_size?: number;
}

export interface TelegramPhoto {
	file_id: string;
	file_unique_id: string;
	width: number;
	height: number;
	file_size?: number;
}


export interface TelegramMessage {
	message_id: number;
	from: User;
	chat: TelegramChat;
	date: number;
	text?: string;
	caption?: string;
	photo?: TelegramPhoto[];
	video?: TelegramVideo;
	document?: TelegramDocument;
}

export interface SendMessageOptions {
	parseMode?: 'Markdown' | 'HTML';
	disablePreview?: boolean;
	silent?: boolean;
	replyTo?: number;
	reply_markup?: InlineKeyboardButton[];
	action?:'typing'|'upload_photo'|'upload_video'
}


export interface CallbackQuery {
	id: string;
	from: User;
	message?: Message;
	inline_message_id?: string;
	chat_instance: string;
	data?: string;
	game_short_name?: string;
}

export interface User {
	id: number;
	is_bot: boolean;
	first_name: string;
	username?: string;
	language_code?: string;
}

export interface Chat {
	id: number;
	type: 'private' | 'group' | 'supergroup' | 'channel';
	title?: string;
	username?: string;
	first_name?: string;
	last_name?: string;
}

// --- TypeScript Interfaces for Telegram Objects ---
export interface Update {
	update_id: number;
	message: TelegramMessage;
	callback_query?: CallbackQuery;
}

export interface Message {
	message_id: number;
	from?: User;
	chat: Chat;
	text?: string;
	date: number;
	caption?: string;
	photo?: TelegramPhotoSize[];
	video?: TelegramVideo;
	document?: TelegramDocument;
	reply_to_message?: Message;
}
