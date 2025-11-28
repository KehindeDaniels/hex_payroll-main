import { MouseEventHandler } from "react";

type Props = {
  children: React.ReactNode;
  onClick?: any;
  type?: "submit" | "button" | "reset";
  className?: string;
  disabled?: boolean;
};

export const GradientButton = ({
  className,
  children,
  type,
  onClick,
  disabled,
}: Props) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    style={{
      background:
        "linear-gradient(90deg, #890BFF 0%, #9B1AFD 14.29%, #AB26FB 28.57%, #B932FA 42.86%, #C63EF8 57.14%, #D24AF7 71.43%, #DD55F7 85.71%, #E761F6 100%)",
      // background:
      //   "linear-gradient(90deg, #002f34 0%, #004953 14.29%, #00696e 28.57%, #00777e   42.86%, #009096 57.14%,#00a4ad 71.43%, #00bfc5 85.71%, #00d3d9 100%)",
    }}
    className={`${className} active:scale-[0.9] transition-all scale-100 text-white rounded-[5px] text-sm `}
  >
    {children}
  </button>
);


export const NormalButton = ({ className, children, type, onClick, disabled }: Props) => (
    <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={{
            background: "#E9EAEB",
        }}
        className={`${className} active:scale-[0.9] transition-all scale-100 text-[#1B1C1E] rounded-[5px] text-sm `}
    >
        {children}
    </button>
);


export const GoogleButton = ({ className, children, type = 'button', onClick, disabled }: Props) => (
    <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={{
            background: 'linear-gradient(white, white) padding-box, linear-gradient(90deg, #890BFF, #9B1AFD, #AB26FB, #B932FA, #C63EF8, #D24AF7, #DD55F7, #E761F6) border-box',
            border: '2px solid transparent'
        }}
        className={`${className} font-supreme  h-[50px] w-[400px] gap-2 flex active:scale-[0.9] transition-all scale-100 justify-center items-center border rounded-[5px] py-2 text-sm `}
    >
        {children}
    </button>
);

export const ActionButton = ({
  className,
  children,
  type,
  onClick,
  disabled,
}: Props) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    style={{
      //   background:
      //     "linear-gradient(white, white) padding-box, linear-gradient(90deg, #890BFF, #9B1AFD, #AB26FB, #B932FA, #C63EF8, #D24AF7, #DD55F7, #E761F6) border-box",
      background:
        "linear-gradient(white, white) padding-box, linear-gradient(90deg, #002f34, #004953, #00696e , #00777e, #009096,#00a4ad, #00bfc5, #00d3d9 ) border-box",
      border: "2px solid transparent",
    }}
    className={`${className} font-supreme flex active:scale-[0.9] transition-all scale-100 justify-center items-center border rounded-[5px] py-2 text-sm `}
  >
    {children}
  </button>
);
