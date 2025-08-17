import { Env, TelegramMessage } from './types';
import { telegramApi } from './telegramApi';
import { Logger } from './logger';

export class handleMessage {

	constructor(private env:Env,private api:telegramApi) {

	}

	 async handle_message(message:TelegramMessage):Promise<void> {

		try{
			if(message.text!.startsWith("/")){
				await this.handle_command(message)
			}else{
				const list_imoji=['😒','😊','👍','😉','😂','🐋','🤣']
				await this.api.sendText(
					message.chat.id,list_imoji[getRandomNumber(0,6)],
					{replyTo:message.message_id})
			}
		}catch (e) {
			Logger.error(
				`
				Error handling ->\n message: ${message.text}}\n
				Error: ${e}
				`);
			await this.api.sendText(message.chat.id,"Sorry, an error occurred!\n");
		}

	}


	private async handle_command(message: TelegramMessage) {
		const message_text=message.text || '';
		const text_list_comm=message_text.split(' ');
		const command_text=text_list_comm[0].toLowerCase();
		const chatId=message.chat.id;
		const messageId_user=message.from.id;

		const btn_main =
			[
				telegramApi.createButtonRow(
					{ text: '❓ Help', callback_data: 'help' }
				),
				telegramApi.createButtonRow(
					{text:'About',callback_data:'about'}
				)
			];

		switch (command_text) {
			/*
			begin Command Basic
			 */
			case '/start':
				await this.api.sendText(
					chatId
					,"<h1>Welcom to tools bot</h1>" +
					"<h2>Show menu : /menu</h2>" +
					"<h2>Help : /help</h2>"+
					"<h2>Chat with AI : /ai</h2>"+
					"<h2>Encrypt text with key : /enc</h2>"+
					"<h2>Decrypt text with key : /dec</h2>"
				,{
						replyTo:messageId_user,
						parseMode:'HTML'
					});
				Logger
					.info(`message command : ${command_text}\n
					ChatId${chatId}\n
					messageId: ${messageId_user}\n
					userId:${messageId_user}`)
				break;

			case '/menu':

				await this.api.sendMenu(chatId,"" +
					"<h1>Main menu choose opetions</h1>",btn_main);

				Logger
					.info(`message command : ${command_text}\n
					ChatId${chatId}\n
					messageId: ${messageId_user}\n
					userId:${messageId_user}`);
				break;

			case '/help':
				await this.api.sendText(
					chatId
					,"<h1>For use bot this command</h1>" +
					"<h2>Show menu : /menu</h2>" +
					"<h2>Help : /help</h2>"+
					"<h2>Chat with AI : /ai</h2>"+
					"<h2>Encrypt text with key : /enc</h2>"+
					"<h2>Decrypt text with key : /dec</h2>"
					,{
						replyTo:messageId_user,
						parseMode:'HTML'
					});

				Logger
					.info(`message command : ${command_text}\n
					ChatId${chatId}\n
					messageId: ${messageId_user}\n
					userId:${messageId_user}`);
				break;
			case '/about':
				await this.api.sendText(
					chatId
					,"<h1>About</h1>" +
					"<h2>This bot Telegram</h2>"
					,{
						replyTo:messageId_user,
						parseMode:'HTML'
					});

				Logger
					.info(`message command : ${command_text}\n
					ChatId${chatId}\n
					messageId: ${messageId_user}\n
					userId:${messageId_user}`);

			/*
				end Command Basic
			 */


			/*
			begin ai command
			 */
			case "/ai":
				const btn_ai =
					[
						telegramApi.createButtonRow(
							{ text: 'HuggingFace', callback_data: 'huggingFace' }
						),
						telegramApi.createButtonRow(
							{text:'OpenRouter',callback_data:'openrouter'}
						),
						telegramApi.createButtonRow(
							{text:'Model',callback_data:'model'}
						),
						telegramApi.createButtonRow(
							{text:'Chat with AI',callback_data:'chat'},
						),
						telegramApi.createButtonRow(
							{text:'Back Main menu',callback_data:'mainMenu'}
						)
					];
				await this.api.sendMenu(chatId
					,"*Model by default DeepSeek R1*" +
					". If you want change it select model." +
					"You must set token HuggingFace or OpenRoute"
					,btn_ai)
				break;


			/*
			end ai command
			 */

			/*
			begin enc
			 */
			case '/enc':
				const btn_enc=[
					telegramApi.createButtonRow(
						{text:'Text',callback_data:'textEnc'},
					),
					telegramApi.createButtonRow(
						{text:'Key',callback_data:'keyEnc'},
					)
				];
				await this.api.sendMenu(chatId,
					"Choose one Text or Key",btn_enc);
				break;
			/*
			end enc
			 */

			/*
			begin dec
			 */
			case '/dnc':
				const btn_dnc=[
					telegramApi.createButtonRow(
						{text:'Text',callback_data:'textDnc'},
					),
					telegramApi.createButtonRow(
						{text:'Key',callback_data:'keyDnc'},
					)
				];
				await this.api.sendMenu(chatId,
					"Choose one Text or Key",btn_dnc);
				break;
			/*
			end dec
			 */


		}
	}
}

function getRandomNumber(min:number, max:number):number {
	max = max + 1;
	return Math.floor(Math.random() * (max - min) + min);
}
