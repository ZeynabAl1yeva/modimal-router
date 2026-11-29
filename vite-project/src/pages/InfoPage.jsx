import Breadcrumbs from '../components/Breadcrumbs';

function InfoPage({ title }) {
  return (
    <div className="container">
      <Breadcrumbs />
      <h1 className="page-title">{title}</h1>
    </div>
  );
}

export default InfoPage;
