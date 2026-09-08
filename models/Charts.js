import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";
import {deleteFromGoogle} from "../helper/helper.js"

 const Chart = sequelize.define("chart", {
    name: {
        type: DataTypes.STRING(),
        allowNull: false
    },
     caption: {
        type: DataTypes.STRING(),
        allowNull: false
     },
     image: {
        type: DataTypes.STRING(),
        allowNull: true,
     },

}, {timestamps: true,

    hooks: {
        beforeDestroy: (chart, options) => {
            return deleteFromGoogle(Chart.image.slice(chart.image.indexOf(process.env.CHARTS_FOLDER)))
        }
    }
}

   
) 

export default Chart