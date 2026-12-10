# PORO violations: recoveryservicessiterecovery › Microsoft.RecoveryServices/SiteRecovery

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [recoveryservicessiterecovery › Microsoft.RecoveryServices/SiteRecovery](../specs/recoveryservicessiterecovery__resource-manager__Microsoft.RecoveryServices__SiteRecovery.md)

## Type/function not in Bicep (2)

- [PORO-E1FF918D71905D68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/ClusterRecoveryPoint.tsp#L104) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/recoveryPoints` — `listByReplicationProtectionCluster`
  - Bicep has no resource type `Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters/recoveryPoints` in `recoveryservicessiterecovery`.
- [PORO-BC1059A71872D93D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/ClusterRecoveryPoint.tsp#L95) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/recoveryPoints/{recoveryPointName}` — `get`
  - Bicep has no resource type `Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters/recoveryPoints` in `recoveryservicessiterecovery`.
