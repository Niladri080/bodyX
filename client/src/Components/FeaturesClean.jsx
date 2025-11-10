import React from "react";
import InfiniteMenu from "./InfiniteMenu";

const Features = () => {
  const items = [
    {
      image:
        "/img1.jpg",
      link: "#ai-workouts",
      title: "Smart AI-based Workout",
      description:
        "Advanced AI algorithms analyze your fitness level and create personalized workout plans that evolve with your progress.",
    },
    {
      image:
        "/img2.jpg",
      link: "#progress-tracking",
      title: "Progress Tracking",
      description:
        "Comprehensive analytics dashboard that monitors your strength gains, endurance improvements, and body composition changes.",
    },
    {
      image:
        "/img3.jpg",
      link: "#diet-plans",
      title: "Personalized Diet Plans",
      description:
        "Custom nutrition strategies tailored to your metabolism, dietary restrictions, and fitness goals for optimal performance.",
    },
    {
      image:
        "/img4.jpg",
      link: "#form-correction",
      title: "Form Correction",
      description:
        "AI-powered motion analysis provides instant feedback on your exercise form, helping prevent injuries and maximize effectiveness.",
    },
    {
      image:
        "/img5.jpg",
      link: "#workout-libraries",
      title: "Workout Libraries",
      description:
        "Access thousands of professionally designed workouts across all fitness levels, from beginner routines to elite athlete training.",
    },
    {
      image:
        "/img6.jpg",
      link: "#real-time-stats",
      title: "Real-time Stats",
      description:
        "Live performance metrics including heart rate, calories burned, reps completed, and workout intensity for data-driven training.",
    },
    {
      image:
        "/img7.jpg",
      link: "#online-trainer",
      title: "Online Trainer with Low Fees",
      description:
        "Connect with certified personal trainers for virtual sessions at a fraction of traditional gym costs, making expert guidance accessible.",
    },
  ];

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
      <InfiniteMenu items={items} />
    </div>
  );
};

export default Features;
