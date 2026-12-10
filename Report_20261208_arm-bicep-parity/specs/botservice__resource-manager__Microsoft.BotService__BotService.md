# botservice › Microsoft.BotService/BotService

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/botservice/resource-manager/Microsoft.BotService/BotService](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/botservice/resource-manager/Microsoft.BotService/BotService)
- **Bicep folders:** `botservice`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource name constraint differs](#resource-name) | 1 | 🟢 simple |

<a id="resource-name"></a>
## Resource name constraint differs (1)

<a id="resource-name-1"></a>
#### 1. `Microsoft.BotService/botServices/channels`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — The wire API already constrains the name; model it as a singleton / literal-name resource so resolveArmResources reports it. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - Generated swagger 2023-09-15-preview: GET `Microsoft.BotService/botServices/{resourceName}/channels/{channelName}` name parameter is a plain string.
  - Generated swagger 2023-09-15-preview: PUT `Microsoft.BotService/botServices/{resourceName}/channels/{channelName}` name parameter is an enum [AlexaChannel, FacebookChannel, EmailChannel, KikChannel, TelegramChannel, SlackChannel, MsTeamsChannel, SkypeChannel, WebChatChannel, DirectLineChannel, SmsChannel, LineChannel, DirectLineSpeechChannel, OutlookChannel, Omnichannel, TelephonyChannel, AcsChatChannel, SearchAssistant, M365Extensions].
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-09-15-preview
- **Problem:** bicep name is constrained to [AcsChatChannel, AlexaChannel, DirectLineChannel, DirectLineSpeechChannel, EmailChannel, FacebookChannel, KikChannel, LineChannel, M365Extensions, MsTeamsChannel, Omnichannel, OutlookChannel, SearchAssistant, SkypeChannel, SlackChannel, SmsChannel, TelegramChannel, TelephonyChannel, WebChatChannel]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.BotService/BotService/BotChannel.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/botservice/resource-manager/Microsoft.BotService/BotService/BotChannel.tsp#L14)
- **Bicep:** [botservice/microsoft.botservice/2023-09-15-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/botservice/microsoft.botservice/2023-09-15-preview/types.md)
