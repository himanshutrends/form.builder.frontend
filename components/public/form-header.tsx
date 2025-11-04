"use client";

import { Form } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { GradientWave } from "@/components/gradient-wave";

interface FormHeaderProps {
  form: Form;
}

export function FormHeader({ form }: FormHeaderProps) {
  const { headerLogo, headerBackground, name, description } = form;

  // Get initials from form name
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className="relative overflow-hidden mb-6"
      style={{
        backgroundImage: headerBackground
          ? `url(${headerBackground})`
          : "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.7) 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text contrast */}
      {/* <div className="absolute inset-0 bg-black/20" /> */}
      <GradientWave
        colors={["#ffffff", "#000000", "#ffffff", "#000000", "#ffffff", "#000000"]}
        shadowPower={10}  
        noiseSpeed={0.000005} 
        noiseFrequency={[0.00005, 0.0005]}
        deform={{ incline: 1.5, noiseAmp: 50, noiseFlow: 5 }}
      />

      {/* Content */}
      <div className="relative z-10 px-10 py-24 max-w-2xl mx-auto ">
        <div className="flex items-start gap-4">
          {/* Logo/Avatar */}
          <Avatar className="h-16 w-16 md:h-20 md:w-20 border-4 border-white/50 shadow-lg">
            {headerLogo && <AvatarImage src={headerLogo} alt={name} />}
            <AvatarFallback className="bg-background text-foreground text-xl">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>

          {/* Form Title and Description */}
          <div className="flex-1 backdrop-blur-md p-4 rounded-md">
            <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-2">
              {name}
            </h1>
            {description && (
              <p className="text-white/90 text-sm md:text-base drop-shadow max-w-2xl">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
