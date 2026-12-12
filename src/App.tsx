import Button from "./components/Button";
import Navbar from "./components/Navbar";
import { Download, MapPin } from "lucide-react";

const App = () => {
  return (
    <div className="bg-(--bg) w-screen h-screen overflow-hidden ">
      <div className="bg-(--bg) w-1/2 mx-auto  ">
        <Navbar></Navbar>
        <div className="flex flex-col gap-6 mt-24">
          <h1 className="text-6xl font-semibold tracking-tighter ">
            Hi, I'm Ishan Jung Malla
          </h1>
          <h2 className="text-lg  text-zinc-500">
            I'm an aspiring software developer passionate about <br />{" "}
            problem-solving, learning new technologies, exploring ideas, and
            gaining different perspectives.
          </h2>
          <div className="text-zinc-500 text-base flex items-center gap-1">
            <MapPin size={16} />
            Kathmandu, Nepal
          </div>
        </div>
        <div className="flex gap-4 mt-10">
          <Button className="gap-2 " variant="primary">
            <Download size={20} />
            Get my resume
          </Button>
          <Button className="gap-2 ">See my work</Button>
        </div>
      </div>
    </div>
  );
};

export default App;
