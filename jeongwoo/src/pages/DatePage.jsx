import useDate from "../hooks/useDate";
import BackButton from "../components/BackButton";

export default function DatePage() {
  const date = useDate();

  return (
    <div className="flex flex-col items-center mt-10 font-mono">
      <h1 className="text-6xl font-bold mb-8">오늘은</h1>
      <p className="text-6xl">{date}</p>
          <BackButton />
    </div>
  );
}