# botservice

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `botservice`  
**Bicep sources (log.out):** `specification/botservice/resource-manager/Microsoft.BotService/BotService/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/botservice/resource-manager/Microsoft.BotService/BotService` | same-dir | 2023-09-15-preview | ok |

## Versions

- Bicep api-versions (8): 2017-12-01, 2018-07-12, 2020-06-02, 2021-03-01, 2021-05-01-preview, 2022-06-15-preview, 2022-09-15, 2023-09-15-preview
- TypeSpec versions (1): 2023-09-15-preview
- Compared: 2023-09-15-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 5 | 5 | 4 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.BotService/botServices/channels | 2023-09-15-preview | bicep name is constrained to [AcsChatChannel, AlexaChannel, DirectLineChannel, DirectLineSpeechChannel, EmailChannel, FacebookChannel, KikChannel, LineChannel, M365Extensions, MsTeamsChannel, Omnichannel, OutlookChannel, SearchAssistant, SkypeChannel, SlackChannel, SmsChannel, TelegramChannel, TelephonyChannel, WebChatChannel]; typespec resource has no @singleton or literal name |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 7/8 bicep api-versions have no TypeSpec version (2021-03-01, 2021-05-01-preview, 2022-06-15-preview, 2022-09-15, …) |

## Recommendations

- **Singleton name not encoded** — Put the closed set on the resource key: `@singleton("default")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.
