export interface UnifiedPlatformItem {
  id: string;
  label: string;
  title: string;
  description: string;
  marginTop?: string;
}

export const unifiedPlatformData: UnifiedPlatformItem[] = [
  {
    id: "tracer-intelligence",
    label: "_Tracer Intelligence",
    title: "Total Visibility into Computational Infrastructure",
    description:
      "Gain real-time, granular insights into every workload and process, independent of coding language, cloud structure or location",
    marginTop: "lg:mt-[140px]",
  },
  {
    id: "tracer-performance",
    label: "_Tracer Performance",
    title: "Predict and optimize compute requirements",
    description:
      "Forecast the exact running time and compute needs of pipelines. Further optimize your underutilized instances and increase the usage of AI models in a cost-efficient manner",
  },
  {
    id: "tracer-debug",
    label: "_Tracer Debug",
    title: "Fix issues Instantly",
    description:
      "Gain deep insights into the root causes of bugs across all analyses, recognise the error type, and solve instantly",
    marginTop: "lg:mt-[80px]",
  },
];
