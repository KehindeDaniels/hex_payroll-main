interface IconButtonProps {
  icon: React.ElementType;
  onClick?: () => void;
}
const IconButton: React.FC<IconButtonProps> = ({ icon: Icon, onClick }) => {
  return (
    <div
      className="flex w-[40px] h-[40px] items-center justify-center border-[#EAECEE] rounded-full border group/iconBtn hover:bg-grey-50 cursor-pointer"
      onClick={onClick}
    >
      <Icon className="size-4 text-grey-500 group-hover/iconBtn:text-secondary-600" />
    </div>
  );
};

export default IconButton;
