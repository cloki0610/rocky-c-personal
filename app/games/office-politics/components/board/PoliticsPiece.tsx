import Image from "next/image";
import boss from "../../assets/boss.svg";
import manager from "../../assets/manager.svg";
import seniorStaff from "../../assets/senior-staff.svg";
import staff from "../../assets/staff.svg";
import type { Piece } from "../../interfaces/OfficePoliticsTypes";

const pieceImages = { boss, manager, staff };

export default function PoliticsPiece({
  piece,
  isSenior,
}: {
  piece: Piece;
  isSenior: boolean;
}) {
  const src =
    piece.type === "staff" && isSenior ? seniorStaff : pieceImages[piece.type];
  return (
    <Image
      src={src}
      alt=""
      width={50}
      height={50}
      className="pointer-events-none h-4/5 w-4/5 object-contain"
    />
  );
}
