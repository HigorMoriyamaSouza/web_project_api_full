export default function InfoTooltip(props) {
    return(
        <div className="info-container">
            <img 
                className="info-container__image" 
                src={props.image} 
                alt={props.imageAltText} 
            />
            <p className="info-container__text">{props.msg}</p>
        </div>
    );
}
