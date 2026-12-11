import Button from "./components/Button";
import Navbar from "./components/Navbar";
import { Download } from "lucide-react";

const App = () => {
  return (
    <div className="bg-(--bg) w-screen h-screen overflow-hidden">
      <Navbar></Navbar>
      <div className="flex gap-4 mt-10">
        <Button className="gap-2 " variant="primary">
          <Download size={20} />
          Get my resume
        </Button>
        <Button className="gap-2 ">See my work</Button>
      </div>
    </div>
  );
};

export default App;
