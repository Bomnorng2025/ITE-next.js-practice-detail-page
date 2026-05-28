export default function ButtonComponent({ name }: { name: string }) {
  return (
    <button className="bg-blue-800 text-white px-5 py-2.5 rounded-[9px] hover:bg-blue-700 active:bg-blue-800">
      {name}
    </button>
  );
}
