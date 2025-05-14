export interface UnifiedPlatformItem {
  id: string;
  label: string;
  title: string;
  description: string;
  marginTop?: string;
  imageSrc?: string;
  imagePosition?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export const unifiedPlatformData: UnifiedPlatformItem[] = [
  {
    id: "tracer-intelligence",
    label: "_Tracer Intelligence",
    title: "Total Visibility into Computational Infrastructure",
    description:
      "Gain real-time, granular insights into every workload and process, independent of coding language, cloud structure or location",
    marginTop: "lg:mt-[240px]",
    imageSrc: "/images/line-35.svg",
    imagePosition: "absolute bottom-[-105px] left-[-1px]",
    imageWidth: 323,
    imageHeight: 104,
  },
  {
    id: "tracer-performance",
    label: "_Tracer Performance",
    title: "Predict and optimize compute requirements",
    description:
      "Forecast the exact running time and compute needs of pipelines. Further optimize your underutilized instances and increase the usage of AI models in a cost-efficient manner",
    imageSrc: "/images/line-52.svg",
    marginTop: "lg:mt-[180px]",
    imagePosition: "absolute bottom-[-102px] left-[-1px]",
    imageWidth: 93,
    imageHeight: 104,
  },
  {
    id: "tracer-debug",
    label: "_Tracer Debug",
    title: "Fix issues Instantly",
    description:
      "Gain deep insights into the root causes of bugs across all analyses, recognise the error type, and solve instantly",
    marginTop: "lg:mt-[240px] lg:ml-[30px]",
    imageSrc: "/images/line-54.svg",
    imagePosition: "absolute bottom-[-192px] left-[-172px]",
    imageWidth: 173,
    imageHeight: 193,
  },
];
