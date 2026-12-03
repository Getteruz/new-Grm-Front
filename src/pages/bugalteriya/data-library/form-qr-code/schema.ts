import { z } from "zod";

export const CropSchema = z.object({
    code: z.string(),
    country: z.object({value: z.string().optional(),label: z.string().optional()}),
    collection: z.object({value: z.string().optional(),label: z.string().optional()}),
    size: z.object({value: z.string().optional(),label: z.string().optional()}),
    shape: z.object({value: z.string().optional(),label: z.string().optional()}),
    style: z.object({value: z.string().optional(),label: z.string().optional()}),
    color: z.object({value: z.string().optional(),label: z.string().optional()}),
    model: z.object({value: z.string().optional(),label: z.string().optional()}),
    factory: z.object({value: z.string().optional(),label: z.string().optional()}),
    isMetric:z.object({value: z.string().optional(),label: z.string().optional()})
});

export type CropFormType = z.infer<typeof CropSchema>;
