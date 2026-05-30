import useClock from "../hooks/useClock";

export default function Clock() {
  const timeString = useClock();

  return (
    <div className="border border-purple-300 rounded-2xl p-8 text-center">
      <h2 className="text-sm text-gray-500">현재 시각</h2>
      <p className="text-4xl text-gray-900 mt-4">{timeString}</p>
    </div>
  );
}