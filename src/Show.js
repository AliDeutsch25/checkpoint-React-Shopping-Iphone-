import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Show() {
    const cardStyle = {
    width: '23rem',
    display: 'flex',
    height: '100%',
    display: 'flex',
    boxShadow: '0 8px 15px 0 rgba(0, 0, 0, 0.2), 0 6px 25px 0 rgba(0, 0, 0, 0.19)',
    flexDirection: 'column'
  };

  const imageStyle = {
    height: '500px',

    objectFit: ''
  };

  const bodyStyle = {
    display: 'flex',
    flexDirection: 'column',
    flex: 1
  };

  const textStyle = {
    flex: 1
  };
  return (
    

  <div style={{ display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',  
    alignItems: 'center',       
    minHeight: '100vh',
    marginTop:  '100px',       
    margin: ' auto' }}>
  
      {/* card 1 */}

      <Card border="success"  style={cardStyle}>
        <Card.Img variant="top" src="https://files.refurbed.com/ii/iphone-14-1662616716.jpg" style={imageStyle}/>
        <Card.Body style={bodyStyle}>
          <Card.Title>Iphone 14</Card.Title>
          <Card.Text style={textStyle}>
            Ecran Super Retina XDR de 6,1 pouces avec Dynamic Island, le processeur A15 Bionic, un système photo double (48 MP grand-angle, 12 MP ultra grand-angle), 
            un port USB-C, une bonne résistance à l'eau (IP68)
          </Card.Text>
          <Button variant="primary">Acheter</Button>
        </Card.Body>
      </Card>

      <Card border="success" style={cardStyle}>
        <Card.Img variant="top" src="https://www.simplytel.de/handyshop/image/2522805?t=1726156052" style={imageStyle} />
        <Card.Body style={bodyStyle}>
          <Card.Title>Iphone 15</Card.Title>
          <Card.Text style={textStyle}>
            Ecran Super Retina XDR de 7,1 pouces avec Dynamic Island, le processeur A12 Bionic, un système photo double (48 MP grand-angle, 16 MP ultra grand-angle), 
            un port USB-C, une bonne résistance à l'eau (IP68)
          </Card.Text>
          <Button variant="primary">Acheter</Button>
        </Card.Body>
      </Card>

      <Card border="success" style={cardStyle}>
        <Card.Img variant="top" src="https://cdn.idealo.com/folder/Product/203247/4/203247482/s1_produktbild_max/apple-iphone-15-256gb-rose.jpg" style={imageStyle}/>
        <Card.Body style={bodyStyle}>
          <Card.Title flex>Iphone 16</Card.Title>
          <Card.Text style={textStyle}>
            Ecran Super Retina XDR de 5,1 pouces avec Dynamic Island, le processeur A20 Bionic, un système photo double (48 MP grand-angle, 16 MP ultra grand-angle), 
            un port USB-C, une bonne résistance à l'eau (IP68)
          </Card.Text>
         <Button variant="primary">Acheter</Button>
        </Card.Body>
      </Card>

      <Card border="success" style={cardStyle}>
        <Card.Img variant="top" src="https://www.sim.de/handyshop/image/1950198?t=1757584344" style={imageStyle} />
        <Card.Body style={bodyStyle}>
          <Card.Title>Iphone 17</Card.Title>
          <Card.Text style={textStyle}>
            Ecran Super Retina XDR de 8,1 pouces avec Dynamic Island, le processeur A24 Bionic, un système photo double (48 MP grand-angle, 48 MP ultra grand-angle), 
            un port USB-C, une bonne résistance à l'eau (IP68)
          </Card.Text>
          <Button variant="primary">Acheter</Button>
        </Card.Body>
      </Card>
      
  </div>
  );
}

export default Show;
  