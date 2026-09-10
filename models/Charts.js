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
        beforeDestroy: async(chart) => {
           if(!chart.image) return;
           const folderPath = process.env.CHART_FOLDER || "chart/";
           const folderIndex = chart.image.indexOf(folderPath);
           if(folderIndex !== -1){
            const filePath = chart.image.slice(folderIndex);
            try {
                await deleteFromGoogle(filePath)
            } catch (error) {
                console.log("Failed to delete image from GCP during beforeDestroy hook.")
            }
           }
        }
    }
}

   
) 

export default Chart