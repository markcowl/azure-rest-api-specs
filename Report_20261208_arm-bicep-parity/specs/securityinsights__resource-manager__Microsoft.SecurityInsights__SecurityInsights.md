# securityinsights › Microsoft.SecurityInsights/SecurityInsights

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights)
- **Bicep folders:** `securityinsights`
- **Issues:** 25 · **estimated effort:** 6.1 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 2 | 8 h |
| [Resource body properties differ](#properties) | 18 | 4.5 d |
| [list* function not a resource action](#list-function) | 4 | 4 h |
| [Resource action missing from some TypeSpec versions](#function-versioning) | 1 | 1 h |

<a id="scope"></a>
## Deployment scopes differ (2)

<a id="scope-1"></a>
#### 1. `Microsoft.SecurityInsights/alertRules/actions`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (All) from its path.
  - [PORO-91C9EC672E614219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L52) `no-operation-decorator` on PUT `createOrUpdate`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L35)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="scope-2"></a>
#### 2. `Microsoft.SecurityInsights/threatIntelligence/indicators`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (All) from its path.
  - [PORO-F02A74A76015AF56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L53) `unregistered-resource` on PUT `create`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L38)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties"></a>
## Resource body properties differ (18)

<a id="properties-3"></a>
#### 3. `Microsoft.SecurityInsights/alertRules`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/AlertRule.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/AlertRule.tsp#L16)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-4"></a>
#### 4. `Microsoft.SecurityInsights/alertRules`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01
- **Problem:** missing in typespec: alertdetailsoverride, alertruletemplatename, customdetails, description, displayname, displaynamesexcludefilter, displaynamesfilter, enabled, entitymappings, eventgroupingsettings, incidentconfiguration, lastmodifiedutc, productfilter, query, queryfrequency, queryperiod, severitiesfilter, severity, suppressionduration, suppressionenabled, tactics, techniques, templateversion, triggeroperator, triggerthreshold
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/AlertRule.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/AlertRule.tsp#L16)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md)

<a id="properties-5"></a>
#### 5. `Microsoft.SecurityInsights/alertRules`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: alertdetailsoverride, alertruletemplatename, customdetails, description, displayname, displaynamesexcludefilter, displaynamesfilter, enabled, entitymappings, eventgroupingsettings, incidentconfiguration, lastmodifiedutc, productfilter, query, queryfrequency, queryperiod, scenarioexclusionpatterns, sentinelentitiesmappings, severitiesfilter, severity, sourcesettings, subtechniques, suppressionduration, suppressionenabled, tactics, techniques, templateversion, triggeroperator, triggerthreshold
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/AlertRule.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/AlertRule.tsp#L16)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-6"></a>
#### 6. `Microsoft.SecurityInsights/alertRules/actions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: triggeruri
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **provider-or-resource-operation:** **Unknown** — Likely: Bicep's body includes the PUT request model, which resolveArmResources cannot see while the PUT is unattached. Resolving the PUT violation (see the scope issue) exposes the request model; re-run the comparison to confirm.
  - [PORO-91C9EC672E614219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L52) `no-operation-decorator` on PUT `createOrUpdate`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-7"></a>
#### 7. `Microsoft.SecurityInsights/alertRuleTemplates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/AlertRuleTemplate.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/AlertRuleTemplate.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-8"></a>
#### 8. `Microsoft.SecurityInsights/alertRuleTemplates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01
- **Problem:** missing in typespec: alertdetailsoverride, alertrulescreatedbytemplatecount, createddateutc, customdetails, description, displayname, displaynamesexcludefilter, displaynamesfilter, entitymappings, eventgroupingsettings, lastupdateddateutc, productfilter, query, queryfrequency, queryperiod, requireddataconnectors, severitiesfilter, severity, status, tactics, techniques, triggeroperator, triggerthreshold, version
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/AlertRuleTemplate.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/AlertRuleTemplate.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md)

<a id="properties-9"></a>
#### 9. `Microsoft.SecurityInsights/alertRuleTemplates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: alertdetailsoverride, alertrulescreatedbytemplatecount, createddateutc, customdetails, description, displayname, displaynamesexcludefilter, displaynamesfilter, entitymappings, eventgroupingsettings, lastupdateddateutc, productfilter, query, queryfrequency, queryperiod, requireddataconnectors, sentinelentitiesmappings, severitiesfilter, severity, sourcesettings, status, subtechniques, tactics, techniques, triggeroperator, triggerthreshold, version
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/AlertRuleTemplate.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/AlertRuleTemplate.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-10"></a>
#### 10. `Microsoft.SecurityInsights/billingStatistics`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: activesystemidcount
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/BillingStatistic.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/BillingStatistic.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-11"></a>
#### 11. `Microsoft.SecurityInsights/dataConnectorDefinitions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: connectionsconfig, connectoruiconfig, createdtimeutc, lastmodifiedutc
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/DataConnectorDefinition.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/DataConnectorDefinition.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-12"></a>
#### 12. `Microsoft.SecurityInsights/dataConnectors`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/DataConnector.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/DataConnector.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-13"></a>
#### 13. `Microsoft.SecurityInsights/dataConnectors`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01
- **Problem:** missing in typespec: addonattributes, auth, awsrolearn, connectordefinitionname, datatype, datatypes, dcrconfig, isactive, lookbackperiod, paging, request, requiredskuspresent, response, subscriptionid, tenantid, tiplookbackperiod
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/DataConnector.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/DataConnector.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md)

<a id="properties-14"></a>
#### 14. `Microsoft.SecurityInsights/dataConnectors`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: addonattributes, auth, awsrolearn, collectionid, connectordefinitionname, connectoruiconfig, datatype, datatypes, dcrconfig, destinationtable, filteredproviders, friendlyname, isactive, lookbackperiod, paging, password, pollingconfig, pollingfrequency, request, requiredskuspresent, response, rolearn, sourcetype, sqsurls, subscriptionid, taxiilookbackperiod, taxiiserver, tenantid, tiplookbackperiod, username, workspaceid
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/DataConnector.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/DataConnector.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-15"></a>
#### 15. `Microsoft.SecurityInsights/entities`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: aadtenantid, aaduserid, accountentityid, accountname, additionaldata, address, alertdisplayname, alertlink, alerttype, algorithm, antispamdirection, appid, appname, azureid, bodyfingerprintbin1, bodyfingerprintbin2, bodyfingerprintbin3, bodyfingerprintbin4, bodyfingerprintbin5, category, clustergroup, clusterqueryendtime, clusterquerystarttime, clustersourceidentifier, clustersourcetype, commandline, compromisedentity, confidencelevel, confidencereasons, confidencescore, confidencescorestatus, countbydeliverystatus, countbyprotectionstatus, countbythreattype, created, createdby, creationtimeutc, deliveryaction, deliverylocation, description, deviceid, devicename, devicesubtype, devicetype, directory, displayname, distinguishedname, dnsdomain, dnsserveripentityid, domainname, edgeid, elevationtoken, endtimeutc, eventtime, externaldirectoryobjectid, fileentityids, filehashentityids, filename, firmwareversion, friendlyname, hashvalue, hive, hostentityid, hostipaddressentityid, hostlogonsessionentityid, hostname, imagefileentityid, importance, incidentinfo, instancename, intent, internetmessageid, iothubentityid, iotsecurityagentid, ipaddressentityid, ipaddressentityids, isauthorized, isdomainjoined, isprogramming, isscanner, isvolumeanomaly, key, keyentityid, labels, language, location, macaddress, mailcount, mailboxprimaryaddress, malwarename, model, netbiosname, networkmessageid, networkmessageids, nicentityids, notes, ntdomain, objectguid, omsagentid, operatingsystem, osfamily, osversion, owners, p1sender, p1senderdisplayname, p1senderdomain, p2sender, p2senderdisplayname, p2senderdomain, parentprocessentityid, processentityids, processid, processingendtime, productcomponentname, productname, productversion, protocols, provideralertid, puid, purduelayer, query, queryresult, querytime, receivedate, recipient, remediationsteps, reporttype, resourceid, resourceidentifiers, sender, senderip, sensor, serialnumber, severity, sid, site, source, starttimeutc, status, subject, submissiondate, submissionid, submitter, subscriptionid, systemalertid, tactics, threatdetectionmethods, threatintelligence, threats, timegenerated, timestamp, updated, updatedby, upn, upnsuffix, url, urls, valuedata, valuename, valuetype, vendor, vendorname, vlans, zone
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/Entity.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Entity.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-16"></a>
#### 16. `Microsoft.SecurityInsights/entityQueries`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: content, createdtimeutc, datasources, description, displayname, enabled, entitiesfilter, inputentitytype, inputfields, lastmodifiedtimeutc, outputentitytypes, querydefinitions, querytemplate, requiredinputfieldssets, templatename, title
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/EntityQuery.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/EntityQuery.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-17"></a>
#### 17. `Microsoft.SecurityInsights/entityQueryTemplates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: content, datatypes, description, entitiesfilter, inputentitytype, querydefinitions, requiredinputfieldssets, title
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/EntityQueryTemplate.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/EntityQueryTemplate.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-18"></a>
#### 18. `Microsoft.SecurityInsights/securityMLAnalyticsSettings`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: anomalysettingsversion, anomalyversion, customizableobservations, description, displayname, enabled, frequency, isdefaultsettings, lastmodifiedutc, requireddataconnectors, settingsdefinitionid, settingsstatus, tactics, techniques
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/SecurityMLAnalyticsSetting.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/SecurityMLAnalyticsSetting.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-19"></a>
#### 19. `Microsoft.SecurityInsights/settings`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** missing in typespec: properties Also: missing in typespec: datasources, entityproviders, isenabled
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/Settings.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Settings.tsp#L15)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-20"></a>
#### 20. `Microsoft.SecurityInsights/threatIntelligence/indicators`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: properties; extra in typespec: kind Also: missing in typespec: additionaldata, confidence, created, createdbyref, defanged, description, displayname, extensions, externalid, externallastupdatedtimeutc, externalreferences, friendlyname, granularmarkings, indicatortypes, killchainphases, labels, language, lastupdatedtimeutc, modified, objectmarkingrefs, parsedpattern, pattern, patterntype, patternversion, revoked, source, threatintelligencetags, threattypes, validfrom, validuntil
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **provider-or-resource-operation:** **Unknown** — Likely: Bicep's body includes the PUT request model, which resolveArmResources cannot see while the PUT is unattached. Resolving the PUT violation (see the scope issue) exposes the request model; re-run the comparison to confirm.
  - [PORO-F02A74A76015AF56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L53) `unregistered-resource` on PUT `create`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function"></a>
## list* function not a resource action (4)

<a id="list-function-21"></a>
#### 21. `Microsoft.SecurityInsights/enrichment`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** Bicep function `listGeodataByIp` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.SecurityInsights/enrichment`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.SecurityInsights/enrichment` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.SecurityInsights/enrichment` the generator would need the generator-function-owner rule (attach functions by path type) to emit `listGeodataByIp`.
  - [PORO-296BF62D8E5E1FAD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72) `needs-review` on POST `listGeodataByIp`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` — `listGeodataByIp` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-22"></a>
#### 22. `Microsoft.SecurityInsights/enrichment`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** Bicep function `listWhoisByDomain` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.SecurityInsights/enrichment`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.SecurityInsights/enrichment` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.SecurityInsights/enrichment` the generator would need the generator-function-owner rule (attach functions by path type) to emit `listWhoisByDomain`.
  - [PORO-C66CB435A2B939FE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110) `needs-review` on POST `listWhoisByDomain`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` — `listWhoisByDomain` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:110](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-23"></a>
#### 23. `Microsoft.SecurityInsights/threatIntelligence`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** Bicep function `createIndicator` on `Microsoft.SecurityInsights/threatIntelligence`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.SecurityInsights/threatIntelligence`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/createIndicator` — `createIndicator` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:203](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L203)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-24"></a>
#### 24. `Microsoft.SecurityInsights/threatIntelligence`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** Bicep function `queryIndicators` on `Microsoft.SecurityInsights/threatIntelligence`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.SecurityInsights/threatIntelligence`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/queryIndicators` — `queryIndicators` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L219)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="function-versioning"></a>
## Resource action missing from some TypeSpec versions (1)

<a id="function-versioning-25"></a>
#### 25. `Microsoft.SecurityInsights/entities`

- **Fix type:** [Resource action missing from some TypeSpec versions](../fix-guide.md#function-versioning) · effort ≈ 1 h
- **Bicep api-versions:** 2025-09-01
- **Problem:** Bicep function `runPlaybook` on `Microsoft.SecurityInsights/entities`: the POST exists in TypeSpec but is an action on `Microsoft.SecurityInsights/entities`. The action is declared on `Microsoft.SecurityInsights/entities` but is not part of the 2025-09-01 projection.
- **Fix:** Fix the versioning decorators (`@added`/`@removed`) on the `runPlaybook` action (and its request/response models) so it exists in every version where the swagger has it.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/entities/{entityId}/runPlaybook` — `runPlaybook` ([Microsoft.SecurityInsights/SecurityInsights/Entity.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Entity.tsp#L60)), resolved as `Microsoft.SecurityInsights/entities`
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md)
