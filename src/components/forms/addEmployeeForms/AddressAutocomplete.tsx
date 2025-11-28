// components/AddressAutocomplete.tsx
import { useEffect, useRef } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
};

const AddressAutocomplete = ({ value, onChange }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ["geocode"],
      componentRestrictions: { country: "ng" }, // adjust for your country
    });

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (place.formatted_address) {
        onChange(place.formatted_address);
      }
    });
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      className="bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] px-4 rounded-md"
      placeholder="13, Golla street, Ikeja, Lagos"
      defaultValue={value}
    />
  );
};

export default AddressAutocomplete;
