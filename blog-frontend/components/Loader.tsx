export default function Loader() {
  return (
    <div className="flex flex-col justify-center items-center py-16">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-dark-700"></div>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-primary-500 border-r-accent-500 absolute top-0 left-0"></div>
      </div>
      <p className="mt-4 text-gray-400 font-medium">Loading...</p>
    </div>
  );
}
