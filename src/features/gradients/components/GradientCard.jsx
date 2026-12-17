import Icon from '@/components/ui/Icon.jsx';
import ColorValues from '@/components/ui/ColorValues.jsx';
import '@/styles/components/palette-card.css';
import './GradientCard.css';
import { useTranslation } from 'react-i18next';
import { gradientCss, gradientDeclaration } from '@/utils/gradient.js';

export default function GradientCard( { item, format = 'hex', onCopy, onRemove, onEdit, disabled } ) {
  const { t } = useTranslation();
  return (
    <li className="color-card gradient-card">
      <div
        className="swatch"
        style={ { background: gradientCss( item ) } }
        aria-label={ t( 'gradient.preview' ) }
        role="img"
      />
      <div className="color-details">
        { item.stops.map( ( stop, index ) => (
          <div className="gradient-stop-summary" key={ index }>
            <ColorValues hex={ stop.hex } primary={ format } visible={ [format] } />
            <span>{ stop.position }%</span>
          </div>
        ) ) }
        <p className="hint gradient-card-direction">{ t( 'gradient.directions.' + item.direction ) }</p>
        <div className="color-actions">
          <button type="button" onClick={ () => onCopy( gradientDeclaration( item ), true ) }>
            <Icon name="copy" />
            { t( 'gradient.copyCss' ) }
          </button>
          <button
            type="button"
            className="icon-button"
            title={ t( 'gradient.edit' ) }
            aria-label={ t( 'gradient.edit' ) }
            disabled={ disabled }
            onClick={ () => onEdit( item ) }
          >
            <Icon name="edit" />
          </button>
          <button
            type="button"
            className="delete icon-button"
            title={ t( 'remove' ) }
            aria-label={ t( 'remove' ) }
            disabled={ disabled }
            onClick={ () => onRemove( item.id ) }
          >
            <Icon name="trash" />
          </button>
        </div>
      </div>
    </li>
  );
}
