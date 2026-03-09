import { Spinner } from 'react-bootstrap';

const Loanding = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
    >
      <Spinner animation="border" variant="primary" style={{ width: '4rem', height: '4rem' }} />
    </div>
  );
};

export default Loanding;
