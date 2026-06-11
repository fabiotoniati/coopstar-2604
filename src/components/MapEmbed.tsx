export default function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-xl">
      <iframe
        title="Localização Coopstar Express"
        src="https://maps.google.com.br/maps?q=Av.+Juruce,+898+-+Moema+-+Sao+Paulo+-+SP&output=embed"
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
