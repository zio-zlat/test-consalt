export default function Loading() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div
        className="w-1/10 relative flex justify-center items-center aspect-square rounded-full 
                bg-[conic-gradient(#FDB056,#81FE95_35%,#FD5656_70%_80%,transparent_80%)] animate-spin
                after:absolute after:content-[''] after:w-9/10 after:h-9/10 after:bg-[#232829] after:rounded-full"
      ></div>
    </div>
  );
}
