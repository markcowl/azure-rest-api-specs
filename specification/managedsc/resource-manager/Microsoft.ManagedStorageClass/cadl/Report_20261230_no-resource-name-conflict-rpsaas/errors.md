# ARM resource report failure

- Project: `specification/managedsc/resource-manager/Microsoft.ManagedStorageClass/cadl`
- Entrypoint: `specification/managedsc/resource-manager/Microsoft.ManagedStorageClass/cadl/main.tsp`
- Source SHA: `64f63169796b004ff32d546e12649097967dc565`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Reproduce: `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/managedsc/resource-manager/Microsoft.ManagedStorageClass/cadl" --report-directory "Report_20261230_no-resource-name-conflict-rpsaas" --rule "@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict"`

## Diagnostics

```text
specification/managedsc/resource-manager/Microsoft.ManagedStorageClass/cadl/main.tsp:22:6 - error spread-enum: Cannot spread members of non-enum type.
```

## Error

```text
Error: TypeSpec compilation reported errors.
    at runWorker (eng/tools/typespec-arm-resource-data/src/worker.ts:327:9)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async handleWorkerMessage (eng/tools/typespec-arm-resource-data/src/index.ts:65:20)
```
