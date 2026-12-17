import { useTranslation } from 'react-i18next';
import { appName } from '@/constants/branding.js';
import styles from './AppHeader.module.css';

export default function AppHeader( { children, preferences, panel = false } ) {
  const { t } = useTranslation();
  return (
    <header className={ 'app-header ' + styles.header }>
      <div className={ styles.brand }>
        { appName === 'Tintoom'
          ? (
            <span className={ styles.logo }>
              <img src="./icons/tintoom-logo.png" width={ panel ? 160 : 176 } height={ panel ? 40 : 44 } alt={ appName } />
            </span>
          )
          : <strong>{ appName }</strong> }
        <div className={ styles.brandText }>{ children }</div>
      </div>
      <div className={ styles.preferences } aria-label={ t( 'appearance' ) }>
        { preferences }
      </div>
    </header>
  );
}
