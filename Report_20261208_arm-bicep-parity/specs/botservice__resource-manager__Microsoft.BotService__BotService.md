# botservice › Microsoft.BotService/BotService

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/botservice/resource-manager/Microsoft.BotService/BotService](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/botservice/resource-manager/Microsoft.BotService/BotService)
- **Bicep folders:** `botservice`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource name constraint differs](#resource-name) | 1 | 1 h |

<a id="resource-name"></a>
## Resource name constraint differs (1)

<a id="resource-name-1"></a>
#### 1. `Microsoft.BotService/botServices/channels`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2023-09-15-preview
- **Problem:** bicep name is constrained to [AcsChatChannel, AlexaChannel, DirectLineChannel, DirectLineSpeechChannel, EmailChannel, FacebookChannel, KikChannel, LineChannel, M365Extensions, MsTeamsChannel, Omnichannel, OutlookChannel, SearchAssistant, SkypeChannel, SlackChannel, SmsChannel, TelegramChannel, TelephonyChannel, WebChatChannel]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.BotService/BotService/BotChannel.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/botservice/resource-manager/Microsoft.BotService/BotService/BotChannel.tsp#L14)
- **Bicep:** [botservice/microsoft.botservice/2023-09-15-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/botservice/microsoft.botservice/2023-09-15-preview/types.md)
