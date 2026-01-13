import React from 'react'
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  BookCheck,
  ChartPie,
  FolderSync,
  Goal,
  Users,
  Zap,
} from "lucide-react";

 const features =[
        {
    icon: Goal,
    title: "Identify Opportunities",
    description:
      "Easily uncover untapped areas to explore and expand your reach effortlessly.",
  },
  {
    icon: BookCheck,
    title: "Build Authority",
    description:
      "Create valuable content that resonates, inspires trust, and positions you as an expert.",
  },
  {
    icon: ChartPie,
    title: "Instant Insights",
    description:
      "Gain immediate, actionable insights with a quick glance, enabling fast decision-making.",
  },
  {
    icon: Users,
    title: "Engage with Your Audience",
    description:
      "Boost audience engagement with interactive features like polls, quizzes, and forms.",
  },
  {
    icon: FolderSync,
    title: "Automate Your Workflow",
    description:
      "Streamline your processes by automating repetitive tasks, saving time and reducing effort.",
  },
  {
    icon: Zap,
    title: "Accelerate Growth",
    description:
      "Supercharge your growth by implementing strategies that drive results quickly and efficiently.",
  },
];

export default function FeatureSection() {
   
  return (
    <div className='min-h-screen flex items-center justify-center'>
        <div className='max-w-screen-lg w-full py-12 px-6'>
            <h2 className='text-4xl md:text-5xl tracking-tight font-bold sm:max-w-xl sm:text-center sm:mx-auto'>Boost Your Strategy with Smart Features</h2>
           <div className='mt-8 w-full mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6'>
           { features.map((feature)=> (
            <Card 
                key={feature.title} 
                className="flex flex-col border-xl overflow-hidden shadow">
                <CardHeader>
                 <feature.icon />
                 <h4 className='mt-3 text-xl font-bold'>
                  {feature.title}    
                </h4>    
                <p className='mt-1 '>
                    {feature.description}
                </p>
                </CardHeader>   
                <CardContent className='mt-auto px-1 pb-0'>
                    <div className='bg-muted h-40'></div>
                </CardContent> 


            </Card>
           ))}
           </div>
        </div>
    </div>
  )
}
