import React from 'react';
import { Circle } from 'lucide-react';
import './index.scss';

const VennDiagram: React.FC = () => {
  return (
    <div className="venn-diagram">
      <div className="outer-circle">
        <span className="label top">EMPRESA</span>
        <div className="inner-circles">
          <div className="circle legitimo">
            <span>Computer Scientist</span>
          </div>
          <div className="circle diferenciador">
            <span>Computational Social Scientist</span>
          </div>
          <div className="circle relevante">
            <span>Data Artist</span>
          </div>
        </div>
        <div className="corner-circles">
          <div className="corner-circle top-left">
            <span>L/D</span>
          </div>
          <div className="corner-circle top-right">
            <span>L/R</span>
          </div>
          <div className="corner-circle bottom">
            <span>D/R</span>
          </div>
        </div>
        <span className="label left">OFERTA</span>
        <span className="label right">PESSOAS</span>
      </div>
      {/* <div className="footer">
        <span>Valkiria Inteligência Criativa 2019</span>
        <div className="social-icons">
          <Circle size={16} />
          <Circle size={16} />
          <Circle size={16} />
          <Circle size={16} />
        </div>
        <span>@valkirialc</span>
      </div> */}
    </div>
  );
};

export default VennDiagram;