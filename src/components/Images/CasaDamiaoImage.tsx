import Image from "next/image";
import casaDamiao from "../../../public/logotipo-casa-damiao.png";

const CasaDamiaoImage = () => {
  return (
    <Image
      src={casaDamiao}
      width={160}
      height={160}
      sizes="100vw"
      alt="crianças a brincar"
      style={{ width: "100%", height: "auto" }}
    />
  );
};
export default CasaDamiaoImage;
