import React, { FunctionComponent } from 'react';
import './index.scss';

interface SubTitleProps {
  title: string;
}

const SubTitle: FunctionComponent<SubTitleProps> = (props) => {
  const { title } = props

  const background: string = 'linear-gradient(to left, rgba(181, 194, 210, 0.3), rgba(181, 194, 210, 0))'
  const justifyContent: string = 'flex-end'
  const textMargin: string = '0 10px 0 0'

  let backgroundColor: string = ''
  let anchorColor: string = ''
  if (title === 'Target Group (Categorical IV)') {
    anchorColor = 'var(--site-accent-soft, #E9CA9B)';
    backgroundColor = `linear-gradient(to right, rgba(233, 202, 155, 0.3), rgba(233, 202, 155, 0))`
  }

  return (
    (title !== 'Impacts') ?
      (<div className='subtitle-main-div' style={{ background: backgroundColor }}>
        <div className='anchor' style={{backgroundColor: anchorColor}}></div>
        <div className='text'>{title}</div>
      </div>)
    : (
      <div className='subtitle-main-div'
        style={ (title === 'Impacts') ? {
          background,
          justifyContent,
        } : {}}
      >
        <div className='text' style={{ margin: textMargin }}>{title}
        </div>
        <div className='anchor'></div>
      </div>
    )

  )
}

export default SubTitle