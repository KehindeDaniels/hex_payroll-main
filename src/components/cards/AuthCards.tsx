"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const AuthCards = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);
  return (
    <div className="w-full min-h-[300px] relative perspective">
      {/* <Image
        className="w-[478px] h-[326px] z-10 mt-4 xl:-mt-8 md:-mt-4 2xl:mt-3 animate-card animate-card-2 absolute"
        alt=""
        src="/authImage.svg"
        width={2000}
        height={2000}
        priority
      /> */}
      <div className="w-full absolute top-[44%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {Array.from({ length: 2 }, (_, i) => (
          <Image
            key={i}
            className={`z-10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[528px] h-[326px] 
                                          ${animate ? `animate-in-${i}` : ""}`}
            alt=""
            src="/rectangle.svg"
            width={2000}
            height={2000}
            style={{
              top: `-${19 * i}px`,
              width: `${510 - i * 20}px`,
              height: `${340 - i * 20}px`,
            }}
          />
        ))}
      </div>

      <div className="relative perspective">
        <Image
          className="w-[478px] h-[326px] z-10 mt-4 xl:-mt-8 md:-mt-4 2xl:mt-3 animate-card animate-card-1 absolute"
          alt=""
          src="/authImage.svg"
          width={2000}
          height={2000}
          priority
        />
        <Image
          className="w-[478px] h-[326px] z-10 mt-4 xl:-mt-8 md:-mt-4 2xl:mt-3 animate-card animate-card-12 absolute"
          alt=""
          src="/authImage.svg"
          width={2000}
          height={2000}
          priority
        />
      </div>
    </div>
  );
};

export default AuthCards;
