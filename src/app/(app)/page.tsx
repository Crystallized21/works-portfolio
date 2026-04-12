import { NavigationBar } from "@/components/common/NavigationBar";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-start ml-8">
      <NavigationBar/>

      <p className="text-lg">
        Welcome to my area of learning. You can think of this as a "blog" documentating my learning on shaders, VFX or
        whatever technical artist things related.
        <br/>
        Games, and especially game development still holds a special place in my heart. Which is why I am trying my best
        to learn as much as I can about the technical side of game development.
        <br/>
        I am hoping that this will not only help
        me to learn more about games but also help others who are interested in learning about these topics.
      </p>

      {/* payload stuff here */}
    </div>
  );
}
