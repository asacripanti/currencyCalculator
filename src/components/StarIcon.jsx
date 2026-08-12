import starFilled from '../../assets/images/icon-star-filled.svg';
import starOutline from '../../assets/images/starUnfill.svg';

function StarIcon({ filled }) {
  return (
    <img
      src={filled ? starFilled : starOutline}
      alt=""
      width="16"
      height="16"
    />
  );
}

export default StarIcon;