import ButtonStateComponent from "@/components/button-state-component";
import ButtonComponent from "@/components/buttonComponent";
// import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center gap-2.5  py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ButtonComponent name="Button 1" />
        <ButtonStateComponent />
      </main>
    </div>
  );
}
