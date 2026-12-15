import Image from 'next/image';

import QelolaFin from '../../assets/qelolafin.png';

const QelolafinLogo = () => {
  return (
    <div className="flex gap-2 items-center">
      <Image src={QelolaFin} alt="qelolafin_logo" placeholder="blur" className="w-10 h-10" />
      <div>
        <span className="block font-bakbak-one text-2xl">Qelola</span>
        <span className="block font-bai-jamjuree text-xs -mt-1 ml-0.5">Finansial</span>
      </div>
    </div>
  );
};

export default QelolafinLogo;
